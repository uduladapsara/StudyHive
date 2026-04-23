import { Link } from "react-router-dom";

const AboutPreview = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ padding: "32px" }}>
          <h2 style={{ marginBottom: "14px" }}>About StudyHive</h2>
          <p style={{ color: "#475569", marginBottom: "18px" }}>
            StudyHive is designed for Science tuition class management. It helps
            tutors manage students, attendance, classes, fees, and exams in a
            professional and organized way.
          </p>
          <Link className="btn btn-primary" to="/about">
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;