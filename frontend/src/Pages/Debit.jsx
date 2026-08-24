
import React, { useState } from "react";
import "../css/Debit.css";

const Debit = () => {
  const [accountNumber, setAccountNumber] = useState("");

  const [account, setAccount] = useState(null);

  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");


  // =========================
  // SEARCH ACCOUNT
  // =========================

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!accountNumber.trim()) {
      setError("Please enter account number");
      setMessage("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");
      setAccount(null);

      const response = await fetch(
        `http://localhost:5000/api/accounts/search/${accountNumber.trim()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Account not found"
        );
      }

      setAccount(data);

    } catch (error) {
      console.error("Search account error:", error);

      setError(
        error.message || "Unable to search account"
      );

    } finally {
      setLoading(false);
    }
  };


  // =========================
  // DEBIT / WITHDRAW MONEY
  // =========================

  const handleDebit = async (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount");
      setMessage("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await fetch(
        "http://localhost:5000/api/accounts/debit",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            accountNumber: account.accountNumber,
            amount: Number(amount),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to withdraw money"
        );
      }

      setMessage(
        `₹${Number(amount).toLocaleString(
          "en-IN"
        )} withdrawn successfully`
      );

      // Update displayed balance
      setAccount((previousAccount) => ({
        ...previousAccount,
        balance: data.account.balance,
      }));

      setAmount("");

    } catch (error) {
      console.error("Debit error:", error);

      setError(
        error.message || "Unable to withdraw money"
      );

    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="debit-page">

      {/* =========================
          PAGE HEADER
      ========================== */}

      <div className="debit-header">

        <h1>
          Withdrawal Money
        </h1>

        <p>
          Search account and withdraw money
        </p>

      </div>


      {/* =========================
          SEARCH CARD
      ========================== */}

      <div className="debit-card">

        <form onSubmit={handleSearch}>

          <div className="debit-form-group">

            <label>
              Account Number
            </label>

            <div className="account-search">

              <input
                type="text"
                value={accountNumber}
                onChange={(e) =>
                  setAccountNumber(e.target.value)
                }
                placeholder="Enter account number"
              />

              <button
                type="submit"
                className="search-button"
                disabled={loading}
              >
                {loading
                  ? "Searching..."
                  : "Search"}
              </button>

            </div>

          </div>

        </form>


        {/* =========================
            ERROR MESSAGE
        ========================== */}

        {error && (
          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              borderRadius: "8px",
              backgroundColor: "#fee2e2",
              color: "#b91c1c",
            }}
          >
            {error}
          </div>
        )}


        {/* =========================
            ACCOUNT DETAILS
        ========================== */}

        {account && (
          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              borderRadius: "10px",
              backgroundColor: "#f8fafc",
            }}
          >

            <h3>
              Account Found
            </h3>

            <p>
              <strong>Account Number:</strong>{" "}
              {account.accountNumber}
            </p>

            <p>
              <strong>Account Holder:</strong>{" "}
              {account.userId?.fullName || "Customer"}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {account.status}
            </p>

            <p>
              <strong>Current Balance:</strong>{" "}
              ₹
              {Number(
                account.balance || 0
              ).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </p>


            {/* =========================
                WITHDRAW FORM
            ========================== */}

            <form onSubmit={handleDebit}>

              <div
                className="debit-form-group"
                style={{ marginTop: "20px" }}
              >

                <label>
                  Withdrawal Amount
                </label>

                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  placeholder="Enter amount"
                />

              </div>


              <button
                type="submit"
                className="search-button"
                disabled={loading}
                style={{
                  marginTop: "15px",
                  width: "100%",
                }}
              >
                {loading
                  ? "Processing..."
                  : "Withdraw Money"}
              </button>

            </form>

          </div>
        )}


        {/* =========================
            SUCCESS MESSAGE
        ========================== */}

        {message && (
          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              borderRadius: "8px",
              backgroundColor: "#dcfce7",
              color: "#166534",
            }}
          >
            {message}
          </div>
        )}

      </div>

    </div>
  );
};

export default Debit;

