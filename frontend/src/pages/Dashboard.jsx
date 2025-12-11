// src/pages/Dashboard.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import api from "../api";
import { logout } from "../store/authSlice";

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // React Query fetch for company profile
  const {
    data: profile,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["companyProfile"],
    queryFn: async () => {
      const res = await api.get("/company/profile");
      return res.data.data; // just the profile object
    },
    // optional: keep cached for 5 minutes
    staleTime: 5 * 60 * 1000,
  });

  // Handle 401 (unauthorized) with logout + redirect
  useEffect(() => {
    if (isError && error?.response?.status === 401) {
      dispatch(logout());
      navigate("/login");
    }
  }, [isError, error, dispatch, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Loading state
  if (isLoading) {
    return (
      <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
        <h2>Dashboard</h2>
        <p>Loading company profile...</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // Error state (non-401)
  if (isError) {
    return (
      <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
        <h2>Dashboard</h2>
        <p style={{ color: "red" }}>
          {error?.response?.data?.message || "Failed to fetch company profile."}
        </p>
        <button onClick={handleLogout}>Back to Login</button>
      </div>
    );
  }

  // If no profile at all (some weird case)
  if (!profile) {
    return (
      <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
        <h2>Dashboard</h2>
        <p>No company profile found.</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // Normal success state
  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
      <button onClick={handleLogout} style={{ float: "right" }}>
        Logout
      </button>
      <h2>Dashboard</h2>
      <h3>{profile.company_name}</h3>
      <p>
        <b>Type:</b> {profile.company_type}
      </p>
      <p>
        <b>Email:</b> {profile.company_email}
      </p>
      <p>
        <b>Phone:</b> {profile.company_phone}
      </p>
      <p>
        <b>Website:</b> {profile.company_website}
      </p>
      <p>
        <b>Location:</b> {profile.city}, {profile.state}, {profile.country}
      </p>
      <p>
        <b>About:</b> {profile.about}
      </p>
    </div>
  );
}

export default Dashboard;
