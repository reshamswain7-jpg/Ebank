import React, { useState } from "react";
import "../css/CreateAccount.css";

const CreateAccount = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    gender: "",
    fatherName: "",
    aadhaar: "",
    pan: "",
    address: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully! 🎉");

        setFormData({
          fullName: "",
          email: "",
          mobile: "",
          gender: "",
          fatherName: "",
          aadhaar: "",
          pan: "",
          address: "",
          password: "",
        });
      } else {
        alert(data.message || "Unable to create account");
      }
    } catch (error) {
      console.error("Create Account Error:", error);

      alert(
        "Unable to connect to EBank server. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-account-page">
      <div className="create-account-container">

        <div className="create-account-header">
          <h1>Create Account</h1>

          <p>
            Enter your personal details
          </p>
        </div>

        <form
          className="create-account-form"
          onSubmit={handleSubmit}
        >

          {/* Full Name */}

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>


          {/* Email */}

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>


          {/* Mobile */}

          <div className="form-group">
            <label>Mobile Number</label>

            <input
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>


          {/* Gender */}

          <div className="form-group">
            <label>Gender</label>

            <div className="gender-options">

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                  required
                />
                Male
              </label>


              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>


              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={formData.gender === "Other"}
                  onChange={handleChange}
                />
                Other
              </label>

            </div>
          </div>


          {/* Father Name */}

          <div className="form-group">
            <label>Father Name</label>

            <input
              type="text"
              name="fatherName"
              placeholder="Enter father's name"
              value={formData.fatherName}
              onChange={handleChange}
              required
            />
          </div>


          {/* Aadhaar */}

          <div className="form-group">
            <label>Aadhaar Number</label>

            <input
              type="text"
              name="aadhaar"
              placeholder="Enter 12 digit Aadhaar number"
              value={formData.aadhaar}
              onChange={handleChange}
              maxLength="12"
              required
            />
          </div>


          {/* PAN */}

          <div className="form-group">
            <label>PAN Card</label>

            <input
              type="text"
              name="pan"
              placeholder="Enter PAN card number"
              value={formData.pan}
              onChange={handleChange}
              maxLength="10"
              required
            />
          </div>


          {/* Address */}

          <div className="form-group">
            <label>Address</label>

            <textarea
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>


          {/* Password */}

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>


          {/* Create Account Button */}

          <button
            type="submit"
            className="create-account-button"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default CreateAccount;