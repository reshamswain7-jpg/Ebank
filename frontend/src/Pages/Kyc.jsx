
import React, { useState } from "react";
import "../css/Kyc.css";

function Kyc() {

  // ======================================
  // SEARCH STATE
  // ======================================

  const [accountNumber, setAccountNumber] =
    useState("");

  const [account, setAccount] =
    useState(null);


  // ======================================
  // KYC FORM STATE
  // ======================================

  const [fullName, setFullName] =
    useState("");

  const [dateOfBirth, setDateOfBirth] =
    useState("");

  const [pan, setPan] =
    useState("");

  const [aadhaar, setAadhaar] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [city, setCity] =
    useState("");

  const [state, setState] =
    useState("");

  const [pincode, setPincode] =
    useState("");


  // ======================================
  // STATUS
  // ======================================

  const [loading, setLoading] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");


  // ======================================
  // SEARCH ACCOUNT
  // ======================================

  const handleSearch = async (e) => {

    e.preventDefault();

    if (!accountNumber.trim()) {

      alert(
        "Please enter account number"
      );

      return;
    }


    try {

      setLoading(true);
      setError("");
      setSuccess("");
      setAccount(null);


      const response = await fetch(
        `http://localhost:5000/api/accounts/search/${accountNumber.trim()}`
      );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Account not found"
        );

      }


      console.log(
        "Account found:",
        data
      );


      setAccount(data);


      // Fill customer details
      // from account/user information

      if (data.userId) {

        setFullName(
          data.userId.fullName || ""
        );

        setEmail(
          data.userId.email || ""
        );

        setMobile(
          data.userId.mobile || ""
        );

      }


    } catch (error) {

      console.error(
        "Search account error:",
        error
      );

      setError(
        error.message ||
        "Unable to search account"
      );

    } finally {

      setLoading(false);

    }
  };


  // ======================================
  // SUBMIT KYC
  // ======================================

  const handleSubmitKyc = async (e) => {

    e.preventDefault();


    if (!account) {

      alert(
        "Please search an account first"
      );

      return;
    }


    if (
      !fullName ||
      !dateOfBirth ||
      !pan ||
      !aadhaar ||
      !mobile ||
      !email ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {

      alert(
        "Please fill all KYC fields"
      );

      return;
    }


    try {

      setSubmitting(true);
      setError("");
      setSuccess("");


      const userId =
        typeof account.userId === "object"
          ? account.userId._id
          : account.userId;


      if (!userId) {

        throw new Error(
          "User ID not found for this account"
        );

      }


      const response = await fetch(
        "http://localhost:5000/api/kyc",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            userId,
            fullName,
            dateOfBirth,
            pan,
            aadhaar,
            mobile,
            email,
            address,
            city,
            state,
            pincode,
          }),
        }
      );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to submit KYC"
        );

      }


      console.log(
        "KYC submitted:",
        data
      );


      setSuccess(
        "KYC submitted successfully"
      );


      // Clear form after successful submit

      setPan("");
      setAadhaar("");
      setAddress("");
      setCity("");
      setState("");
      setPincode("");


    } catch (error) {

      console.error(
        "Submit KYC error:",
        error
      );

      setError(
        error.message ||
        "Unable to submit KYC"
      );

    } finally {

      setSubmitting(false);

    }
  };


  return (
    <div className="kyc-page">

      {/* ======================================
          PAGE HEADER
      ====================================== */}

      <div className="kyc-header">

        <p className="kyc-banking-label">
          Banking System
        </p>

        <h1>
          KYC Update
        </h1>

        <p className="kyc-subtitle">
          Search account and update customer KYC details.
        </p>

      </div>


      {/* ======================================
          SEARCH CARD
      ====================================== */}

      <div className="kyc-card">

        <form onSubmit={handleSearch}>

          <div className="kyc-form-group">

            <label>
              Account Number
            </label>

            <div className="kyc-search-box">

              <input
                type="text"
                value={accountNumber}
                onChange={(e) =>
                  setAccountNumber(
                    e.target.value
                  )
                }
                placeholder="Enter account number"
              />

              <button
                type="submit"
                className="kyc-search-button"
                disabled={loading}
              >
                {loading
                  ? "Searching..."
                  : "Search"}
              </button>

            </div>

          </div>

        </form>

      </div>


      {/* ======================================
          ERROR
      ====================================== */}

      {error && (

        <div
          style={{
            marginTop: "20px",
            padding: "14px",
            borderRadius: "10px",
            background: "#fee2e2",
            color: "#b91c1c",
          }}
        >
          {error}
        </div>

      )}


      {/* ======================================
          SUCCESS
      ====================================== */}

      {success && (

        <div
          style={{
            marginTop: "20px",
            padding: "14px",
            borderRadius: "10px",
            background: "#dcfce7",
            color: "#166534",
          }}
        >
          {success}
        </div>

      )}


      {/* ======================================
          ACCOUNT FOUND
      ====================================== */}

      {account && (

        <div
          className="kyc-card"
          style={{
            marginTop: "25px",
          }}
        >

          <div>

            <h2>
              Customer KYC Details
            </h2>

            <p>
              Account Number:{" "}
              <strong>
                {account.accountNumber}
              </strong>
            </p>

            <p>
              Account Status:{" "}
              <strong>
                {account.status}
              </strong>
            </p>

          </div>


          {/* ======================================
              KYC FORM
          ====================================== */}

          <form
            onSubmit={handleSubmitKyc}
            style={{
              marginTop: "25px",
            }}
          >

            {/* Full Name */}

            <div className="kyc-form-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
                }
                placeholder="Enter full name"
              />

            </div>


            {/* Date of Birth */}

            <div className="kyc-form-group">

              <label>
                Date of Birth
              </label>

              <input
                type="date"
                value={dateOfBirth}
                onChange={(e) =>
                  setDateOfBirth(
                    e.target.value
                  )
                }
              />

            </div>


            {/* PAN */}

            <div className="kyc-form-group">

              <label>
                PAN
              </label>

              <input
                type="text"
                value={pan}
                onChange={(e) =>
                  setPan(
                    e.target.value.toUpperCase()
                  )
                }
                placeholder="Enter PAN"
              />

            </div>


            {/* Aadhaar */}

            <div className="kyc-form-group">

              <label>
                Aadhaar
              </label>

              <input
                type="text"
                value={aadhaar}
                onChange={(e) =>
                  setAadhaar(e.target.value)
                }
                placeholder="Enter Aadhaar"
                maxLength="12"
              />

            </div>


            {/* Mobile */}

            <div className="kyc-form-group">

              <label>
                Mobile
              </label>

              <input
                type="text"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value)
                }
                placeholder="Enter mobile number"
              />

            </div>


            {/* Email */}

            <div className="kyc-form-group">

              <label>
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Enter email"
              />

            </div>


            {/* Address */}

            <div className="kyc-form-group">

              <label>
                Address
              </label>

              <textarea
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                placeholder="Enter address"
                rows="3"
              />

            </div>


            {/* City */}

            <div className="kyc-form-group">

              <label>
                City
              </label>

              <input
                type="text"
                value={city}
                onChange={(e) =>
                  setCity(e.target.value)
                }
                placeholder="Enter city"
              />

            </div>


            {/* State */}

            <div className="kyc-form-group">

              <label>
                State
              </label>

              <input
                type="text"
                value={state}
                onChange={(e) =>
                  setState(e.target.value)
                }
                placeholder="Enter state"
              />

            </div>


            {/* Pincode */}

            <div className="kyc-form-group">

              <label>
                Pincode
              </label>

              <input
                type="text"
                value={pincode}
                onChange={(e) =>
                  setPincode(e.target.value)
                }
                placeholder="Enter pincode"
                maxLength="6"
              />

            </div>


            {/* Submit */}

            <button
              type="submit"
              disabled={submitting}
              style={{
                marginTop: "20px",
                padding: "12px 24px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {submitting
                ? "Submitting..."
                : "Submit KYC"}
            </button>

          </form>

        </div>

      )}

    </div>
  );
}

export default Kyc;

