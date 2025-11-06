import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const role = searchParams.get("role") || "learner";
  const userType = role === "mentor" ? "Mentor" : "Student";

  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === "mentor") navigate("/teacher-dashboard");
    else navigate("/student-dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-overlay"></div>

      <div className="login-container">
        <div className="login-left">
          <h1 className="app-title">StudentConnect</h1>
          <p className="app-quote">
            “Education is not the learning of facts, but the training of the mind to think.”
            <br /> <span>– Albert Einstein</span>
          </p>
        </div>

        <div className="login-right">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Login as {userType}</h2>
            <div className="input-group">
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
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <p className="switch-role">
              Not a {userType}?{" "}
              <a
                href={
                  role === "mentor"
                    ? "/login?role=learner"
                    : "/login?role=mentor"
                }
              >
                Switch to {role === "mentor" ? "Student" : "Mentor"} login
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
