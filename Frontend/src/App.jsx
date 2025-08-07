import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Match from "./Match";
import Champions from "./Champions";
import OAuthCallback from "./OAuthCallback";
import { AuthProvider } from "./utils/AuthContext";
import { GoogleOAuthProvider } from "@react-oauth/google";

const App = () => {
  return (
    <GoogleOAuthProvider clientId="779493415309-v809dnujajh5ef1nhastpg5j98q9plam.apps.googleusercontent.com">
      <AuthProvider>
        <Router basename="/predictor/">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/match" element={<Match />} />
            <Route path="/champions" element={<Champions />} />
            <Route path="/oauth-callback" element={<OAuthCallback />} />
          </Routes>
        </Router>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
};

export default App;