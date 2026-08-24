import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Login.css";

function Login() {
  const navigate = useNavigate();

  const [emailMobile, setEmailMobile] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (emailMobile === "" || password === "") {
      alert("Please enter your email/mobile number and password.");
      return;
    }

    // Login successful
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  };

  const handleDemoLogin = () => {
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  };

  return (
    <div className="login-page">

      {/* ================= LEFT SIDE ================= */}

      <div className="login-left">

        {/* EBank */}

        <div className="login-brand">
          <div className="ebank-logo">
            E
          </div>

          <span>
            EBank
          </span>
        </div>


        {/* Home */}

        <Link
          to="/"
          className="login-home"
        >
          Home
        </Link>


        {/* Welcome */}

        <div className="login-left-content">

          <h1>
            Welcome Back
          </h1>

          <h2>
            Banking that is simple &amp; secure.
          </h2>

          <p>
            Access your account, manage money and make
            secure transactions any time, anywhere.
          </p>

        </div>


        {/* Security */}

        <div className="login-security">

          <div className="security-lock">
            🔒
          </div>

          <div>

            <h3>
              Bank-Level Security
            </h3>

            <p>
              Your information is protected with advanced
              security technology.
            </p>

          </div>

        </div>

      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="login-right">

        <div className="login-container">

          <h1>
            Welcome Back!
          </h1>

          <p className="login-subtitle">
            Login to access your EBank account
          </p>


          <form onSubmit={handleLogin}>

            {/* Email / Mobile */}

            <div className="login-field">

              <label>
                Email or Mobile Number
              </label>

              <input
                type="text"
                placeholder="Enter email or mobile number"
                value={emailMobile}
                onChange={(e) =>
                  setEmailMobile(e.target.value)
                }
              />

            </div>


            {/* Password Header */}

            <div className="password-heading">

              <label>
                Password
              </label>

              <a href="#forgot-password">
                Forgot Password?
              </a>

            </div>


            {/* Password */}

            <div className="password-box">

              <span>
                🔒
              </span>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

            </div>


            {/* Remember Me */}

            <div className="remember-row">

              <label>

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span>
                  Remember me
                </span>

              </label>

            </div>


            {/* Login */}

            <button
              type="submit"
              className="login-account-button"
            >
              Login to Account
            </button>

          </form>


          {/* Demo Login */}

          <button
            type="button"
            className="demo-button"
            onClick={handleDemoLogin}
          >
            🔑 Login with Demo Account
          </button>


          {/* Create Account */}

          <div className="create-account">

            <span>
              Don't have an account?
            </span>

            <Link to="/create-account">
              Create Account
            </Link>

          </div>


          {/* Secure */}

          <div className="secure-text">
            🔒 Your connection is secure and encrypted
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;