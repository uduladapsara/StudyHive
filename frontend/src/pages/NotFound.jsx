import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <MainLayout>
      <section className="section">
        <div className="container card" style={{ padding: 40, textAlign: "center" }}>
          <h1>404</h1>
          <p style={{ margin: "12px 0 20px", color: "#64748b" }}>Page not found.</p>
          <Link className="btn btn-primary" to="/">Back to Home</Link>
        </div>
      </section>
    </MainLayout>
  );
};

export default NotFound;