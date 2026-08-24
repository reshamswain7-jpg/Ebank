
import React, { useEffect, useState } from "react";
import "../css/KycAdmin.css";

function KycAdmin() {
  const [kycs, setKycs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ===============================
  // FETCH ALL KYC
  // ===============================

  const fetchKyc = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/kyc"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch KYC"
        );
      }

      setKycs(data.kycs || []);
    } catch (error) {
      console.error("Fetch KYC error:", error);

      setError(
        error.message || "Unable to fetch KYC records"
      );
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // VERIFY KYC
  // ===============================

  const handleVerify = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/kyc/${id}/verify`,
        {
          method: "PUT",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to verify KYC"
        );
      }

      alert("KYC verified successfully");

      fetchKyc();
    } catch (error) {
      console.error("Verify KYC error:", error);
      alert(error.message);
    }
  };

  // ===============================
  // REJECT KYC
  // ===============================

  const handleReject = async (id) => {
    const reason = window.prompt(
      "Enter rejection reason:"
    );

    if (!reason) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/kyc/${id}/reject`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            rejectionReason: reason,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to reject KYC"
        );
      }

      alert("KYC rejected successfully");

      fetchKyc();
    } catch (error) {
      console.error("Reject KYC error:", error);
      alert(error.message);
    }
  };

  // ===============================
  // LOAD DATA
  // ===============================

  useEffect(() => {
    fetchKyc();
  }, []);

  // ===============================
  // LOADING
  // ===============================

  if (loading) {
    return (
      <div className="kyc-admin-page">
        <div className="kyc-admin-header">
          <div>
            <p className="kyc-admin-label">
              Banking System
            </p>

            <h1>KYC Verification</h1>

            <p>
              Review and verify customer KYC details.
            </p>
          </div>
        </div>

        <div className="kyc-admin-message">
          Loading KYC records...
        </div>
      </div>
    );
  }

  return (
    <div className="kyc-admin-page">

      {/* ===============================
          HEADER
      ================================ */}

      <div className="kyc-admin-header">

        <div>
          <p className="kyc-admin-label">
            Banking System
          </p>

          <h1>
            KYC Verification
          </h1>

          <p>
            Review and verify customer KYC details.
          </p>
        </div>

        <div className="kyc-total-card">

          <span>
            Total KYC
          </span>

          <strong>
            {kycs.length}
          </strong>

        </div>

      </div>


      {/* ===============================
          ERROR
      ================================ */}

      {error && (
        <div className="kyc-error">
          {error}
        </div>
      )}


      {/* ===============================
          EMPTY
      ================================ */}

      {!error && kycs.length === 0 && (
        <div className="kyc-empty">

          <div className="kyc-empty-icon">
            📋
          </div>

          <h2>
            No KYC Records
          </h2>

          <p>
            No customer KYC applications are available.
          </p>

        </div>
      )}


      {/* ===============================
          KYC LIST
      ================================ */}

      {kycs.length > 0 && (
        <div className="kyc-admin-list">

          {kycs.map((kyc) => (

            <div
              className="kyc-admin-card"
              key={kyc._id}
            >

              {/* CARD HEADER */}

              <div className="kyc-card-header">

                <div>
                  <h2>
                    {kyc.fullName}
                  </h2>

                  <p>
                    Customer KYC
                  </p>
                </div>

                <span
                  className={`kyc-status ${kyc.status
                    ?.toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {kyc.status}
                </span>

              </div>


              {/* DETAILS */}

              <div className="kyc-details">

                <div className="kyc-detail">
                  <span>PAN</span>
                  <strong>{kyc.pan}</strong>
                </div>

                <div className="kyc-detail">
                  <span>Aadhaar</span>
                  <strong>{kyc.aadhaar}</strong>
                </div>

                <div className="kyc-detail">
                  <span>Mobile</span>
                  <strong>{kyc.mobile}</strong>
                </div>

                <div className="kyc-detail">
                  <span>Email</span>
                  <strong>{kyc.email}</strong>
                </div>

                <div className="kyc-detail">
                  <span>Date of Birth</span>
                  <strong>
                    {kyc.dateOfBirth
                      ? new Date(
                          kyc.dateOfBirth
                        ).toLocaleDateString()
                      : "-"}
                  </strong>
                </div>

                <div className="kyc-detail">
                  <span>Pincode</span>
                  <strong>{kyc.pincode}</strong>
                </div>

                <div className="kyc-detail kyc-address">
                  <span>Address</span>

                  <strong>
                    {kyc.address}, {kyc.city},{" "}
                    {kyc.state} - {kyc.pincode}
                  </strong>
                </div>

              </div>


              {/* REJECTION REASON */}

              {kyc.status === "Rejected" &&
                kyc.rejectionReason && (

                  <div className="kyc-rejection">

                    <strong>
                      Rejection Reason
                    </strong>

                    <p>
                      {kyc.rejectionReason}
                    </p>

                  </div>
                )}


              {/* ACTION BUTTONS */}

              {kyc.status === "Pending" && (

                <div className="kyc-actions">

                  <button
                    className="kyc-verify-button"
                    onClick={() =>
                      handleVerify(kyc._id)
                    }
                  >
                    ✓ Verify KYC
                  </button>

                  <button
                    className="kyc-reject-button"
                    onClick={() =>
                      handleReject(kyc._id)
                    }
                  >
                    ✕ Reject KYC
                  </button>

                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default KycAdmin;

