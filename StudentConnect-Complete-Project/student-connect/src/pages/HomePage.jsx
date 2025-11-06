import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(".homepage-nav");
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar homepage-nav">
        <div className="navbar-logo">🎓 StudentConnect</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-buttons">
          <button
            className="nav-btn login"
            onClick={() => navigate("/login?role=mentor")}
          >
            Mentor Login
          </button>
          <button
            className="nav-btn signup"
            onClick={() => navigate("/login?role=student")}
          >
            Student Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-bg"></div>
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>
            Real-time <span>Mentoring & Learning</span> with Live Chat 💬
          </h1>
          <p>
            Where curiosity meets guidance — connect instantly with mentors and
            peers to learn, grow, and achieve together in real time.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">🎥 Watch Demo</button>
            <button className="secondary-btn">🚀 Explore Now</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <h2>
          About <span>StudentConnect</span>
        </h2>
        <p>
          StudentConnect bridges the gap between learners and mentors through
          instant, real-time mentoring sessions. Our platform empowers students
          to ask, learn, and grow — while mentors share their expertise in an
          engaging, collaborative environment.
        </p>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <h2>
          Why Choose <span>StudentConnect?</span>
        </h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>💬 Real-Time Chat</h3>
            <p>Instantly connect with mentors and discuss topics with live chat.</p>
          </div>
          <div className="feature-card">
            <h3>📊 Smart Dashboards</h3>
            <p>Monitor your progress and sessions in a sleek, easy-to-use dashboard.</p>
          </div>
          <div className="feature-card">
            <h3>🤖 AI-Powered Matching</h3>
            <p>Get paired with the best mentors for your questions automatically.</p>
          </div>
          <div className="feature-card">
            <h3>🎓 Community Learning</h3>
            <p>Collaborate with peers to grow faster together.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="footer-content">
          <h3>🎓 StudentConnect</h3>
          <p>Empowering students and mentors through real-time collaboration.</p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#contact">Contact</a>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} StudentConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
