const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const session = require('express-session');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // Frontend URL
    credentials: true
}));
app.use(bodyParser.json());

// Session setup
app.use(session({
    secret: process.env.SESSION_SECRET || 'premier_league_predictor_secret',
    resave: false,
    saveUninitialized: false
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Passport serialization
passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser((id, done) => {
    db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
        if (err) return done(err);
        if (results.length === 0) return done(null, false);
        
        const user = results[0];
        done(null, {
            id: user.id,
            username: user.username,
            email: user.email
        });
    });
});

// Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: 'http://localhost:3000/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        // Check if user exists
        db.query('SELECT * FROM users WHERE email = ?', [profile.emails[0].value], async (err, results) => {
            if (err) return done(err);
            
            if (results.length > 0) {
                // User exists, return user
                return done(null, results[0]);
            } else {
                // Create new user
                const username = profile.displayName.replace(/\s+/g, '') + profile.id.substring(0, 5);
                const email = profile.emails[0].value;
                const password = await bcrypt.hash(Math.random().toString(36).slice(-10), 10);
                
                db.query(
                    'INSERT INTO users (username, email, password, google_id) VALUES (?, ?, ?, ?)',
                    [username, email, password, profile.id],
                    (err, result) => {
                        if (err) return done(err);
                        
                        // Get the newly created user
                        db.query('SELECT * FROM users WHERE id = ?', [result.insertId], (err, results) => {
                            if (err) return done(err);
                            return done(null, results[0]);
                        });
                    }
                );
            }
        });
    } catch (error) {
        return done(error);
    }
}));

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'premier_league_predictor'
});

// Connect to MySQL
db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');

    // Create tables if they don't exist
    const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      google_id VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

    db.query(createUsersTable, (err) => {
        if (err) {
            console.error('Error creating users table:', err);
        } else {
            console.log('Users table ready');
        }
    });
});

// Routes
app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;

    // Validate input
    if (!username || !email || !password) {
        return res.json({ success: false, error: 'All fields are required' });
    }

    try {
        // Check if user already exists
        db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
            if (err) {
                console.error('Database error:', err);
                return res.json({ success: false, error: 'Database error' });
            }

            if (results.length > 0) {
                return res.json({ success: false, error: 'Email already registered' });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // Insert new user
            db.query(
                'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
                [username, email, hashedPassword],
                (err, result) => {
                    if (err) {
                        console.error('Error registering user:', err);
                        return res.json({ success: false, error: 'Error registering user' });
                    }

                    res.json({ success: true, message: 'Registration successful' });
                }
            );
        });
    } catch (error) {
        console.error('Server error:', error);
        res.json({ success: false, error: 'Server error' });
    }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
        return res.json({ success: false, message: 'Email and password are required' });
    }

    try {
        // Find user by email
        db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
            if (err) {
                console.error('Database error:', err);
                return res.json({ success: false, message: 'Database error' });
            }

            if (results.length === 0) {
                return res.json({ success: false, message: 'Invalid email or password' });
            }

            const user = results[0];

            // Compare passwords
            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                return res.json({ success: false, message: 'Invalid email or password' });
            }

            // Login successful
            res.json({
                success: true,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email
                }
            });
        });
    } catch (error) {
        console.error('Server error:', error);
        res.json({ success: false, message: 'Server error' });
    }
});

// Google OAuth routes
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback', 
    passport.authenticate('google', { failureRedirect: 'http://localhost:5173/login' }),
    (req, res) => {
        // Successful authentication
        const user = {
            id: req.user.id,
            username: req.user.username,
            email: req.user.email
        };
        
        // Redirect to frontend with user data
        res.redirect(`http://localhost:5173/oauth-callback?user=${encodeURIComponent(JSON.stringify(user))}`);
    }
);

// Check if user is authenticated
app.get('/api/user', (req, res) => {
    if (req.isAuthenticated()) {
        res.json({ success: true, user: req.user });
    } else {
        res.json({ success: false, message: 'Not authenticated' });
    }
});

// Logout route
app.get('/api/logout', (req, res) => {
    req.logout((err) => {
        if (err) {
            return res.json({ success: false, message: 'Error logging out' });
        }
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});