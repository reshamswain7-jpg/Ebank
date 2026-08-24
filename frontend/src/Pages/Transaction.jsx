
import React, { useEffect, useState } from "react";
import "../css/Transaction.css";

function Transaction() {

  // ===============================
  // STATES
  // ===============================

  const [accountNumber, setAccountNumber] =
    useState("");

  const [transactionDate, setTransactionDate] =
    useState("");

  const [transactions, setTransactions] =
    useState([]);

  const [totalTransactions, setTotalTransactions] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [searched, setSearched] =
    useState(false);


  // ===============================
  // FETCH TRANSACTIONS
  // ===============================

  const fetchTransactions = async (
    account = "",
    date = ""
  ) => {

    try {

      setLoading(true);
      setError("");

      let url =
        "http://localhost:5000/api/transactions";

      const params = new URLSearchParams();


      if (account.trim()) {
        params.append(
          "accountNumber",
          account.trim()
        );
      }


      if (date) {
        params.append(
          "date",
          date
        );
      }


      if (params.toString()) {
        url += `?${params.toString()}`;
      }


      console.log(
        "Fetching transactions:",
        url
      );


      const response =
        await fetch(url);


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to fetch transactions"
        );

      }


      console.log(
        "Transaction response:",
        data
      );


      setTransactions(
        data.transactions || []
      );


      setTotalTransactions(
        data.totalTransactions || 0
      );


    } catch (error) {

      console.error(
        "Transactions Error:",
        error
      );

      setError(
        error.message ||
        "Unable to fetch transactions"
      );

      setTransactions([]);
      setTotalTransactions(0);

    } finally {

      setLoading(false);

    }
  };


  // ===============================
  // LOAD ALL TRANSACTIONS
  // ===============================

  useEffect(() => {

    fetchTransactions();

  }, []);


  // ===============================
  // SEARCH
  // ===============================

  const handleSearch = async (e) => {

    e.preventDefault();

    setSearched(true);

    await fetchTransactions(
      accountNumber,
      transactionDate
    );
  };


  // ===============================
  // CLEAR
  // ===============================

  const handleClear = async () => {

    setAccountNumber("");
    setTransactionDate("");
    setSearched(false);
    setError("");

    await fetchTransactions(
      "",
      ""
    );
  };


  // ===============================
  // FORMAT DATE
  // ===============================

  const formatDate = (date) => {

    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };


  return (
    <div className="transaction-page">

      {/* ===============================
          HEADER
      =============================== */}

      <div className="transaction-top">

        <div className="transaction-heading">

          <p className="banking-label">
            Banking System
          </p>

          <h1>
            Transaction History
          </h1>

          <p className="transaction-subtitle">
            View and manage all account transactions.
          </p>

        </div>


        {/* ===============================
            TOTAL TRANSACTIONS
        =============================== */}

        <div className="total-transactions">

          <span>
            Total Transactions
          </span>

          <strong>
            {loading
              ? "..."
              : totalTransactions}
          </strong>

        </div>

      </div>


      {/* ===============================
          SEARCH FILTERS
      =============================== */}

      <form
        className="transaction-filter-card"
        onSubmit={handleSearch}
      >

        {/* Account Number */}

        <div className="transaction-filter-group">

          <label>
            Account Number
          </label>

          <input
            type="text"
            placeholder="Search account number"
            value={accountNumber}
            onChange={(e) =>
              setAccountNumber(
                e.target.value
              )
            }
          />

        </div>


        {/* Transaction Date */}

        <div className="transaction-filter-group">

          <label>
            Transaction Date
          </label>

          <input
            type="date"
            value={transactionDate}
            onChange={(e) =>
              setTransactionDate(
                e.target.value
              )
            }
          />

        </div>


        {/* Buttons */}

        <div className="transaction-buttons">

          <button
            type="submit"
            className="transaction-search-button"
            disabled={loading}
          >
            {loading
              ? "Searching..."
              : "Search"}
          </button>


          <button
            type="button"
            className="transaction-clear-button"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>

        </div>

      </form>


      {/* ===============================
          ERROR
      =============================== */}

      {error && (

        <div
          style={{
            marginTop: "20px",
            padding: "14px 18px",
            borderRadius: "10px",
            background: "#fee2e2",
            color: "#b91c1c",
          }}
        >

          {error}

        </div>

      )}


      {/* ===============================
          TRANSACTION LIST
      =============================== */}

      {transactions.length > 0 ? (

        <div
          className="transaction-list"
          style={{
            marginTop: "30px",
          }}
        >

          {transactions.map(
            (transaction) => (

              <div
                className="transaction-item"
                key={transaction._id}
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  padding: "18px",
                  marginBottom: "12px",
                  borderRadius: "12px",
                  background: "#ffffff",
                  border:
                    "1px solid #e5e7eb",
                }}
              >

                {/* Left */}

                <div>

                  <h3>
                    {transaction.transactionType}
                  </h3>

                  <p>
                    Account:{" "}
                    {transaction.accountNumber}
                  </p>

                  <p>
                    {transaction.description}
                  </p>

                  <small>
                    {formatDate(
                      transaction.createdAt
                    )}
                  </small>

                </div>


                {/* Right */}

                <div
                  style={{
                    textAlign: "right",
                  }}
                >

                  <strong
                    style={{
                      fontSize: "20px",
                    }}
                  >
                    {transaction.transactionType ===
                    "Credit"
                      ? "+"
                      : "-"}
                    ₹
                    {Number(
                      transaction.amount || 0
                    ).toLocaleString(
                      "en-IN",
                      {
                        minimumFractionDigits: 2,
                      }
                    )}
                  </strong>

                  <p>
                    Balance: ₹
                    {Number(
                      transaction.balanceAfterTransaction ||
                      0
                    ).toLocaleString(
                      "en-IN",
                      {
                        minimumFractionDigits: 2,
                      }
                    )}
                  </p>

                </div>

              </div>

            )
          )}

        </div>

      ) : (

        /* ===============================
            NO TRANSACTIONS
        =============================== */

        <div className="no-transactions">

          <div className="no-transaction-icon">
            📋
          </div>

          <h2>
            {loading
              ? "Searching Transactions..."
              : searched
                ? "No Transaction Found"
                : "No Transactions Available"}
          </h2>

          <p>
            {loading
              ? "Please wait while we search your transactions."
              : error
                ? "Unable to load transactions."
                : searched
                  ? "There are no transactions matching your search."
                  : "There are no transactions available."}
          </p>

        </div>

      )}

    </div>
  );
}

export default Transaction;

