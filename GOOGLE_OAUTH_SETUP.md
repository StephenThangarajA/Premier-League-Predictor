# Google OAuth Setup Instructions

## 1. Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"

## 2. Configure the OAuth Consent Screen

1. Click on "OAuth consent screen" in the left sidebar
2. Select "External" user type (unless you have a Google Workspace account)
3. Fill in the required information:
   - App name: "Premier League Predictor"
   - User support email: Your email address
   - Developer contact information: Your email address
4. Click "Save and Continue"
5. Add the following scopes:
   - `./auth/userinfo.email`
   - `./auth/userinfo.profile`
6. Click "Save and Continue"
7. Add any test users if needed, then click "Save and Continue"

## 3. Create OAuth 2.0 Client ID

1. Click on "Credentials" in the left sidebar
2. Click "Create Credentials" > "OAuth client ID"
3. Select "Web application" as the application type
4. Name: "Premier League Predictor Web Client"
5. Add the following Authorized JavaScript origins:
   - `http://localhost:5173`
6. Add the following Authorized redirect URIs:
   - `http://localhost:3000/auth/google/callback`
7. Click "Create"

## 4. Add Credentials to Your Application

1. Copy the generated Client ID and Client Secret
2. Update the following files with your credentials:

### Backend (.env file)
```
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
```

### Frontend (App.jsx)
```jsx
<GoogleOAuthProvider clientId="your_client_id_here">
```

## 5. Testing the Integration

1. Start your backend server: `cd Backend && npm run dev`
2. Start your frontend application: `cd Frontend && npm run dev`
3. Navigate to the login page and click "Sign In With Google"
4. You should be redirected to Google's authentication page
5. After successful authentication, you should be redirected back to your application

## Troubleshooting

- If you encounter CORS issues, ensure your backend CORS settings are correctly configured
- Check that your redirect URIs exactly match what's configured in the Google Cloud Console
- Verify that your Client ID is correctly set in both the backend and frontend
- Make sure your OAuth consent screen is properly configured