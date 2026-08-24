import React, { useEffect, useState } from "react";
import "../css/Accounts.css";

const Accounts = () => {
  const [accountData, setAccountData] = useState({
    totalAccounts: 0,
    activeAccounts: 0,
    totalBalance: 0,
    accounts: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/accounts"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch accounts"
        );
      }

      setAccountData(data);
    } catch (error) {
      console.error("Accounts Error:", error);

      setError(
        "Unable to load account information."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="accounts-page">

      {/* BREADCRUMB */}

      <div className="accounts-breadcrumb">
        eBank Banking
      </div>


      {/* PAGE HEADER */}

      <div className="accounts-header">

        <h1>
          Accounts
        </h1>

        <p>
          View and manage all your eBank accounts in one place.
        </p>

      </div>


      {/* ACCOUNT SUMMARY */}

      <div className="account-summary">

        {/* TOTAL BALANCE */}

        <div className="account-summary-card">

          <div className="summary-icon balance-icon">
            💰
          </div>

          <div className="summary-content">

            <p>
              Total Balance
            </p>

            <h2>
              {loading
                ? "Loading..."
                : `₹${formatCurrency(
                    accountData.totalBalance
                  )}`}
            </h2>

          </div>

        </div>


        {/* TOTAL ACCOUNTS */}

        <div className="account-summary-card">

          <div className="summary-icon account-icon">
            🏦
          </div>

          <div className="summary-content">

            <p>
              Total Accounts
            </p>

            <h2>
              {loading
                ? "..."
                : String(
                    accountData.totalAccounts
                  ).padStart(2, "0")}
            </h2>

          </div>

        </div>


        {/* ACTIVE ACCOUNTS */}

        <div className="account-summary-card">

          <div className="summary-icon active-icon">
            ✓
          </div>

          <div className="summary-content">

            <p>
              Active Accounts
            </p>

            <h2>
              {loading
                ? "..."
                : String(
                    accountData.activeAccounts
                  ).padStart(2, "0")}
            </h2>

          </div>

        </div>

      </div>


      {/* ERROR */}

      {error && (
        <div
          style={{
            marginTop: "20px",
            padding: "12px",
            color: "#b91c1c",
            background: "#fee2e2",
            borderRadius: "8px",
          }}
        >
          {error}
        </div>
      )}


      {/* EBANK BENEFITS */}

      <section className="benefits-section">

        <div className="benefits-header">

          <p className="benefits-label">
            eBank Benefits
          </p>

          <h2>
            Manage your money better
          </h2>

        </div>


        {/* BENEFITS CARDS */}

        <div className="benefits-grid">

          {/* Secure Banking */}

          <div className="benefit-card">

            <div className="benefit-icon">
              🔒
            </div>

            <h3>
              Secure Banking
            </h3>

            <p>
              Your accounts and transactions are
              protected with advanced security.
            </p>

          </div>


          {/* Instant Transfers */}

          <div className="benefit-card">

            <div className="benefit-icon">
              ⚡
            </div>

            <h3>
              Instant Transfers
            </h3>

            <p>
              Transfer money quickly between your
              accounts or to other banks.
            </p>

          </div>


          {/* Track Spending */}

          <div className="benefit-card">

            <div className="benefit-icon">
              📊
            </div>

            <h3>
              Track Spending
            </h3>

            <p>
              Monitor your transactions and
              understand your spending habits.
            </p>

          </div>


          {/* 24/7 Access */}

          <div className="benefit-card">

            <div className="benefit-icon">
              🌐
            </div>

            <h3>
              24/7 Access
            </h3>

            <p>
              Access your accounts anytime from
              anywhere using eBank.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Accounts;