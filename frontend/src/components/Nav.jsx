import React from "react";
import "../css/Nav.css";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        🏦 <span>EBank</span>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">

        <a href="/dashboard">
          📊 <span>Dashboard</span>
        </a>

        <a href="/accounts">
          💳 <span>Accounts</span>
        </a>

        <a href="/create-account">
          ➕ <span>Create Account</span>
        </a>

        <a href="/debit">
          💸 <span>Debit</span>
        </a>

        <a href="/credit">
          💰 <span>Credit</span>
        </a>

        <a href="/transaction">
          🔄 <span>Transaction</span>
        </a>

        <a href="/kyc">
          🪪 <span>KYC</span>
        </a>

      </div>

      {/* Right Side */}
      <div className="nav-right">

        {/* Notification */}
        <button
          className="notification"
          title="Notifications"
        >
          🔔
        </button>

        {/* User */}
        <div className="user">

          <div className="user-logo">
            R
          </div>

          <span className="user-name">
            Resham
          </span>

          <span className="arrow">
            ▼
          </span>

        </div>

        {/* Logout */}
        <button className="logout">
          🚪 Logout
        </button>

      </div>

    </nav>
  );
};

export default Nav;