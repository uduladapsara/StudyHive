import { Link } from "react-router-dom";

const ContactPreview = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ padding: "32px" }}>
          <h2 style={{ marginBottom: "14px" }}>Need Help?</h2>
          <p style={{ color: "#475569", marginBottom: "18px" }}>
            Contact StudyHive administration for tuition registration, support,
            and student management inquiries.
          </p>
          <Link className="btn btn-primary" to="/contact">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;