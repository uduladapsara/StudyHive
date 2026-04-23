import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="section">
      <div className="container">
        <div
          className="card"
          style={{
            padding: "48px",
            background: "linear-gradient(135deg, #0f172a, #1d4ed8)",
            color: "#fff",
          }}
        >
          <h1 style={{ fontSize: "44px", marginBottom: "16px" }}>
            Welcome to StudyHive
          </h1>
          <p style={{ maxWidth: "750px", color: "#dbeafe", marginBottom: "24px" }}>
            A smart and professional student management system for Science tuition
            classes. Manage students, classes, attendance, payments, and exam
            performance in one easy platform.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link className="btn btn-primary" to="/login">
              Login
            </Link>
            <Link className="btn btn-secondary" to="/register">
              Register
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;