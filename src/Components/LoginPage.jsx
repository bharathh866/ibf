import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import loginbg from "../assets/login.jpeg";
const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const roles = JSON.parse(localStorage.getItem("roles") || "[]");
      if (roles.includes("Admin")) {
        navigate("/admin/dashboard");
      } else if (roles.includes("BankEmployee")) {
        navigate("/employee/dashboard");
      } else if (roles.includes("Customer")) {
        navigate("/customer/profile");
      } else {
        navigate("/");
      }
    }
    // eslint-disable-next-line
  }, [navigate]);

  // Validation helper
  const validateField = (name, value) => {
    switch (name) {
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^\S+@\S+\.\S+$/.test(value)) return "Invalid email address";
        break;
      case "password":
        if (!value) return "Password is required";
        break;
      default:
        break;
    }
    return "";
  };

  const validateAll = () => {
    const validationErrors = {};
    Object.entries(formData).forEach(([name, value]) => {
      const error = validateField(name, value);
      if (error) validationErrors[name] = error;
    });
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const errorMsg = validateField(name, value);
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (errorMsg) newErrors[name] = errorMsg;
      else delete newErrors[name];
      return newErrors;
    });
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!validateAll()) return;

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5123/api/Auth/Login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setSubmitError(errorData.message || "Login failed");
        setLoading(false);
        return;
      }

      const data = await response.json();

      if (!data.accessToken) {
        setSubmitError("Login response missing access token.");
        setLoading(false);
        return;
      }

      // Store tokens and roles in localStorage
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken || "");
      localStorage.setItem("roles", JSON.stringify(data.roles || []));
localStorage.setItem("userName", data.userName || "User");
      // Dispatch custom authChange event to update navbar immediately
      window.dispatchEvent(new Event("authChange"));

      // Redirect user based on role
      if (data.roles && data.roles.includes("Admin")) {
        navigate("/admin/dashboard");
      } else if (data.roles && data.roles.includes("BankEmployee")) {
        navigate("/employee/dashboard");
      } else if (data.roles && data.roles.includes("Customer")) {
        navigate("/");
      } else {
        setSubmitError("User role not recognized");
      }
    } catch (err) {
      console.error("Login error:", err);
      setSubmitError("Unable to connect to server. Please try later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        padding: "20px",
        boxSizing: "border-box",
            backgroundImage: `url(${loginbg})`,
             backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center"
        
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "400px",
          width: "100%",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 0 15px rgba(0,0,0,0.1)",
          backgroundColor: "white",
        }}
        noValidate
        aria-label="Login form"
      >
        <h2 className="mb-4 text-center">Log In</h2>

        {submitError && (
          <div role="alert" aria-live="assertive" className="alert alert-danger">
            {submitError}
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-control ${errors.email ? "is-invalid" : formData.email ? "is-valid" : ""}`}
            aria-required="true"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "emailError" : undefined}
            placeholder="example@email.com"
            autoComplete="email"
          />
          {errors.email && <div id="emailError" className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label">
            Password <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className={`form-control ${errors.password ? "is-invalid" : formData.password ? "is-valid" : ""}`}
            aria-required="true"
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby={errors.password ? "passwordError" : undefined}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
          {errors.password && <div id="passwordError" className="invalid-feedback">{errors.password}</div>}
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading} aria-disabled={loading}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
