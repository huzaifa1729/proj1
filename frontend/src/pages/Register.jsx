// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../api";
import { setCredentials } from "../store/authSlice";

function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [step, setStep] = useState(1); // 1 = user, 2 = company
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [userData, setUserData] = useState({
    full_name: "",
    email: "",
    password: "",
    gender: "m",
    mobile_no: "",
  });

  const [companyData, setCompanyData] = useState({
    company_name: "",
    company_type: "",
    company_email: "",
    company_phone: "",
    company_website: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
    logo_url: null,
    banner_url: null,
    about: "",
    established_year: 2024,
  });

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompanyData((prev) => ({ ...prev, [name]: value }));
  };

  const goNext = (e) => {
    e.preventDefault();
    setError("");

    // Basic validation for user step
    if (!userData.full_name || !userData.email || !userData.password) {
      setError("Please fill full name, email and password.");
      return;
    }
    if (!userData.mobile_no) {
      setError("Please enter mobile number.");
      return;
    }

    setStep(2);
  };

  const goBack = (e) => {
    e.preventDefault();
    setError("");
    setStep(1);
  };

  const handleSubmitAll = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 1) Register user
      await api.post("/auth/register", userData);

      // 2) Login immediately to get token
      const loginRes = await api.post("/auth/login", {
        email: userData.email,
        password: userData.password,
      });

      const { token, user_id, email } = loginRes.data.data;

      // 3) Update Redux + localStorage via authSlice
      dispatch(
        setCredentials({
          token,
          userId: user_id,
          email,
        })
      );

      // 4) Create company profile
      await api.post("/company/register", companyData);

      alert("Registration completed successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Register</h2>
      <p>Step {step} of 2</p>

      {error && (
        <div style={{ color: "red", marginBottom: 12 }}>
          {error}
        </div>
      )}

      {step === 1 && (
        <form onSubmit={goNext}>
          <h3>User Details</h3>

          <div style={{ marginBottom: 12 }}>
            <label>Full Name</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="full_name"
              value={userData.full_name}
              onChange={handleUserChange}
              placeholder="Your full name"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Email</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="email"
              name="email"
              value={userData.email}
              onChange={handleUserChange}
              placeholder="you@example.com"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Password</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="password"
              name="password"
              value={userData.password}
              onChange={handleUserChange}
              placeholder="At least 6 characters"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Gender</label>
            <select
              name="gender"
              value={userData.gender}
              onChange={handleUserChange}
              style={{ width: "100%", padding: 8 }}
            >
              <option value="m">Male</option>
              <option value="f">Female</option>
              <option value="o">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Mobile No</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="mobile_no"
              value={userData.mobile_no}
              onChange={handleUserChange}
              placeholder="Your mobile number"
            />
          </div>

          <button type="submit" style={{ padding: "8px 16px", marginRight: 8 }}>
            Next: Company Details
          </button>

          <span style={{ marginLeft: 8 }}>
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmitAll}>
          <h3>Company Details</h3>

          <div style={{ marginBottom: 12 }}>
            <label>Company Name</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="company_name"
              value={companyData.company_name}
              onChange={handleCompanyChange}
              placeholder="Huzaifa Tech"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Company Type</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="company_type"
              value={companyData.company_type}
              onChange={handleCompanyChange}
              placeholder="Software / Services / etc."
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Company Email</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="email"
              name="company_email"
              value={companyData.company_email}
              onChange={handleCompanyChange}
              placeholder="contact@company.com"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Company Phone</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="company_phone"
              value={companyData.company_phone}
              onChange={handleCompanyChange}
              placeholder="Phone"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Website</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="company_website"
              value={companyData.company_website}
              onChange={handleCompanyChange}
              placeholder="https://example.com"
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Address Line 1</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="address_line1"
              value={companyData.address_line1}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Address Line 2</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="address_line2"
              value={companyData.address_line2}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>City</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="city"
              value={companyData.city}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>State</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="state"
              value={companyData.state}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Postal Code</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="postal_code"
              value={companyData.postal_code}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Country</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="text"
              name="country"
              value={companyData.country}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>About</label>
            <textarea
              style={{ width: "100%", padding: 8 }}
              name="about"
              value={companyData.about}
              onChange={handleCompanyChange}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Established Year</label>
            <input
              style={{ width: "100%", padding: 8 }}
              type="number"
              name="established_year"
              value={companyData.established_year}
              onChange={handleCompanyChange}
            />
          </div>

          <button
            onClick={goBack}
            style={{ padding: "8px 16px", marginRight: 8 }}
            disabled={loading}
          >
            Back
          </button>
          <button
            type="submit"
            style={{ padding: "8px 16px" }}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Complete Registration"}
          </button>
        </form>
      )}
    </div>
  );
}

export default Register;
