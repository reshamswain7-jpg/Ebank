import React from "react";
import { Link } from "react-router-dom";
import "../css/Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}

      <div className="home-content">

        <div className="home-badge">
          🏦 Welcome to EBank
        </div>

        <h1>
          Banking Made
          <br />
          <span>Simple & Secure</span>
        </h1>

        <p>
          Manage your money, accounts and transactions
          securely from anywhere, anytime.
        </p>


        {/* IMPORTANT: Get Started */}

        <Link
          to="/login"
          className="get-started-button"
        >
          Get Started
        </Link>

      </div>


      {/* Right Side Banking Illustration */}

      <div className="home-visual">

        <div className="bank-card">

          <div className="card-top">
            <span>EBank</span>
            <span>💳</span>
          </div>

          <div className="card-chip">
            ▰
          </div>

          <div className="card-number">
            •••• &nbsp; •••• &nbsp; •••• &nbsp; 4589
          </div>

          <div className="card-bottom">
            <span>RESHAM</span>
            <span>EBANK</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;