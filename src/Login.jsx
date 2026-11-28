
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { auth, db } from "./firebase";
import "./Login.css";

function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState("farmer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isSignup) {
        if (!name.trim()) {
          throw new Error("Please enter your full name.");
        }

        const result = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        await updateProfile(result.user, {
          displayName: name.trim(),
        });

        await set(ref(db, `users/${result.user.uid}`), {
          name: name.trim(),
          email: email.trim(),
          role: role,
          createdAt: Date.now(),
        });

        onLogin?.(result.user, role);
      } else {
        const result = await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        const snapshot = await get(
          ref(db, `users/${result.user.uid}`)
        );

        if (!snapshot.exists()) {
          throw new Error(
            "Account profile not found. Please contact support."
          );
        }

        const userData = snapshot.val();

        if (userData.role !== role) {
          throw new Error(
            `This account is registered as ${userData.role}. Please select the correct account type.`
          );
        }

        onLogin?.(result.user, userData.role);
      }
    } catch (error) {
      const errors = {
        "auth/email-already-in-use": "This email is already registered.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/weak-password": "Password must contain at least 6 characters.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/network-request-failed": "Network error. Please try again.",
        "auth/too-many-requests": "Too many attempts. Please try later.",
        "PERMISSION_DENIED": "Database permission denied. Check Firebase Rules.",
      };

      setMessage(
        errors[error.code] ||
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      setMessage("Please enter your email address first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("Password reset link sent to your email.");
    } catch (error) {
      setMessage(
        error.code === "auth/user-not-found"
          ? "No account found with this email."
          : error.message
      );
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🌱</div>

        <h1>AgroMitra AI</h1>
        <p className="login-subtitle">
          Your Smart Farming Assistant
        </p>

        <div className="login-heading">
          <h2>{isSignup ? "Create Account" : "Welcome Back!"}</h2>
          <p>
            {isSignup
              ? "Join AgroMitra AI today"
              : "Login to continue to your account"}
          </p>
        </div>

        <div className="role-selector">
          <button
            type="button"
            className={role === "farmer" ? "selected" : ""}
            onClick={() => setRole("farmer")}
          >
            👨‍🌾 Farmer
          </button>

          <button
            type="button"
            className={role === "shopkeeper" ? "selected" : ""}
            onClick={() => setRole("shopkeeper")}
          >
            🏪 Shopkeeper
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="login-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="login-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {!isSignup && (
            <button
              type="button"
              className="forgot-password"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>
          )}

          {message && (
            <div className="login-message" role="alert">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isSignup
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <div className="login-switch">
          {isSignup
            ? "Already have an account?"
            : "New to AgroMitra AI?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage("");
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </div>

        <p className="login-footer">
          🌾 Empowering Farmers with AI Technology
        </p>
      </div>
    </div>
  );
}

export default Login;
