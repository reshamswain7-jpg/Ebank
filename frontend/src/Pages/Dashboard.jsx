import React from "react";
import { Link } from "react-router-dom";
import "../css/Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">

      {/* =========================
          HEADER
      ========================== */}
      <div className="dashboard-header">
        <p className="dashboard-title">
          Customer Dashboard
        </p>

        <h1>
          Welcome back, RESHAM! <span>👋</span>
        </h1>

        <p className="dashboard-subtitle">
          Here's what's happening with your account today.
        </p>
      </div>


      {/* =========================
          BALANCE CARDS
      ========================== */}
      <div className="balance-section">

        {/* Total Balance */}
        <div className="balance-card total-balance">

          {/* <div className="card-date">
            19 August 2026
          </div> */}

          <p className="card-label">
            Total Balance
          </p>

          <h2>
            ₹4,85,920.50
          </h2>

          <p className="card-info">
            Available balance
          </p>

        </div>


        {/* Active Accounts */}
        <div className="balance-card active-accounts">

          <div className="card-date">
            19 August 2026
          </div>

          <p className="card-label">
            Active Accounts
          </p>

          <h2>
            ₹2,45,680.50
          </h2>

          <span className="active-status">
            ● ACTIVE
          </span>

        </div>

      </div>


      {/* =========================
          QUICK ACTIONS
      ========================== */}
      <section className="dashboard-section">

        <div className="section-heading">
          <h2>Quick Actions</h2>

          <p>
            Manage your banking activities quickly.
          </p>
        </div>


        <div className="quick-actions">

          <Link to="/debit" className="action-card">
            <div className="action-icon debit-icon">
              💸
            </div>

            <div>
              <h3>Debit</h3>
              <p>Make a debit transaction</p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>


          <Link to="/credit" className="action-card">
            <div className="action-icon credit-icon">
              💰
            </div>

            <div>
              <h3>Credit</h3>
              <p>Add money to your account</p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>


          <Link to="/accounts" className="action-card">
            <div className="action-icon account-icon">
              💳
            </div>

            <div>
              <h3>Accounts</h3>
              <p>View your accounts</p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>


          <Link to="/kyc" className="action-card">
            <div className="action-icon kyc-icon">
              🪪
            </div>

            <div>
              <h3>KYC</h3>
              <p>Manage verification</p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>

        </div>

      </section>


      {/* =========================
          RECENT TRANSACTIONS
      ========================== */}
      <section className="dashboard-section">

        <div className="section-heading transaction-heading">
          <div>
            <h2>Recent Transactions</h2>

            <p>
              Your latest account activity.
            </p>
          </div>

          <Link
            to="/transactions"
            className="view-all"
          >
            View All →
          </Link>
        </div>


        <div className="transaction-table">

          {/* Table Header */}
          <div className="transaction-row transaction-header">

            <span>Date</span>
            <span>Description</span>
            <span>Type</span>
            <span>Amount</span>

          </div>


          {/* Transaction 1 */}
          <div className="transaction-row">

            <span>
              19 Aug 2026
            </span>

            <span className="transaction-description">
              ATM Withdrawal
            </span>

            <span className="debit-text">
              Debit
            </span>

            <span className="debit-amount">
              - ₹5,000.00
            </span>

          </div>


          {/* Transaction 2 */}
          <div className="transaction-row">

            <span>
              18 Aug 2026
            </span>

            <span className="transaction-description">
              Salary Credit
            </span>

            <span className="credit-text">
              Credit
            </span>

            <span className="credit-amount">
              + ₹50,000.00
            </span>

          </div>


          {/* Transaction 3 */}
          <div className="transaction-row">

            <span>
              17 Aug 2026
            </span>

            <span className="transaction-description">
              Online Payment
            </span>

            <span className="debit-text">
              Debit
            </span>

            <span className="debit-amount">
              - ₹2,500.00
            </span>

          </div>


          {/* Transaction 4 */}
          <div className="transaction-row">

            <span>
              16 Aug 2026
            </span>

            <span className="transaction-description">
              UPI Transfer
            </span>

            <span className="credit-text">
              Credit
            </span>

            <span className="credit-amount">
              + ₹12,000.00
            </span>

          </div>

        </div>

      </section>


      {/* =========================
          ACCOUNT STATUS
      ========================== */}
      <section className="dashboard-section">

        <div className="section-heading">

          <h2>
            Account Status
          </h2>

          <p>
            Your account and verification status.
          </p>

        </div>


        <div className="status-container">

          {/* Account Status */}
          <div className="status-card">

            <div className="status-icon">
              🏦
            </div>

            <div className="status-content">

              <span>
                Account Status
              </span>

              <strong>
                Active
              </strong>

            </div>

            <div className="status-check">
              ✓
            </div>

          </div>


          {/* KYC Status */}
          <div className="status-card">

            <div className="status-icon">
              🪪
            </div>

            <div className="status-content">

              <span>
                KYC Status
              </span>

              <strong>
                Verified
              </strong>

            </div>

            <div className="status-check">
              ✓
            </div>

          </div>


          {/* Account Number */}
          <div className="status-card">

            <div className="status-icon">
              🔐
            </div>

            <div className="status-content">

              <span>
                Account Number
              </span>

              <strong>
                XXXX XXXX 4582
              </strong>

            </div>

            <div className="status-check">
              ✓
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Dashboard;