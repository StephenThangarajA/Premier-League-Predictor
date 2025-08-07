import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginImg from "./assets/login.svg";
import LogoPurple from "./assets/logo1.png";
import Google from "./assets/google.svg";
import { useAuth } from "./utils/AuthContext";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import "./style/Login.css";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "", username: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({ email: "", password: "", username: "" });
  };

  const validateForm = () => {
    const { email, password, username } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      alert("Email is required.");
      return false;
    }
    if (!emailRegex.test(email)) {
      alert("Enter a valid email.");
      return false;
    }
    if (!password) {
      alert("Password is required.");
      return false;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return false;
    }
    if (!isLogin && (!username || username.length < 3)) {
      alert("Username must be at least 3 characters.");
      return false;
    }
    return true;
  };

  const handlePasswordReset = () => {
    if (!formData.email) {
      alert("Please enter your email to reset your password.");
      return;
    }
    alert("Password reset functionality is not available.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (isLogin) {
        // LOGIN
        try {
          const res = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: formData.email, password: formData.password })
          });
          const data = await res.json();
          if (data.success) {
            // Store user data in context
            login(data.user);
            alert('Login successful!');
            navigate('/');
          } else {
            alert(data.message || 'Login failed');
          }
        } catch (err) {
          alert('Error connecting to server');
        }
      } else {
        // REGISTER
        try {
          const res = await fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          });
          const data = await res.json();
          if (data.success) {
            alert('Registration successful!');
            setIsLogin(true);
          } else {
            alert(data.error || 'Registration failed');
          }
        } catch (err) {
          alert('Error connecting to server');
        }
      }
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:3000/auth/google';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <div className="login">
      <div className="login__content">
        <div className="login__img">
          <img src={LoginImg} alt="login-img" />
        </div>
        <div className="login__forms">
          {isLogin ? (
            <form onSubmit={handleSubmit} className="login__registre" id="login-in">
              <div className="login__logo">
                <img src={LogoPurple} className="purple__logo" alt="Logo" />
                <a href="#">Predictor</a>
              </div>
              <h1 className="login__title">Sign In</h1>
              <div className="login__box">
                <i className="bx bx-at login__icon"></i>
                <input type="text" name="email" id="email" placeholder="Email" className="login__input" value={formData.email} onChange={handleChange} />
              </div>
              <div className="login__box">
                <i className="bx bx-lock-alt login__icon"></i>
                <input type="password" name="password" placeholder="Password" className="login__input" value={formData.password} onChange={handleChange} />
              </div>
              <a href="#" className="login__forgot" onClick={handlePasswordReset}>Forgot password?</a>
              <button type="submit" className="login__button">Sign In</button>
              <button type="button" onClick={handleGoogleLogin} className="login__button google-signin">
                <img src={Google} alt="Google Icon" className="google-icon" />
                Sign In With Google
              </button>
              <div>
                <span className="login__account">Don't have an Account? </span>
                <span className="login__signin" onClick={toggleForm}> Sign Up</span>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="login__create" id="login-up">
              <div className="login__logo">
                <img src={LogoPurple} className="purple__logo" alt="Logo" />
                <a href="#">Predictor</a>
              </div>
              <h1 className="login__title">Create Account</h1>
              <div className="login__box">
                <i className="bx bx-user login__icon"></i>
                <input type="text" name="username" placeholder="Username" className="login__input" value={formData.username} onChange={handleChange} />
              </div>
              <div className="login__box">
                <i className="bx bx-at login__icon"></i>
                <input type="text" name="email" placeholder="Email" className="login__input" value={formData.email} onChange={handleChange} />
              </div>
              <div className="login__box">
                <i className="bx bx-lock-alt login__icon"></i>
                <input type="password" name="password" placeholder="Password" className="login__input" value={formData.password} onChange={handleChange} />
              </div>
              <button type="submit" className="login__button">Sign Up</button>
              <button type="button" onClick={handleGoogleLogin} className="login__button google-signin">
                <img src={Google} alt="Google Icon" className="google-icon" />
                Sign Up With Google
              </button>
              <div>
                <span className="login__account">Already have an Account? </span>
                <span className="login__signup" onClick={toggleForm}> Sign In</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;