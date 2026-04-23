import MainLayout from "../../layouts/MainLayout";
import { SUBJECT, TUTOR_NAME } from "../../utils/constants";

const AboutUs = () => {
  return (
    <MainLayout>
      <section className="section">
        <div className="container">
          <div className="card page-intro">
            <h1>About StudyHive</h1>
            <p>
              StudyHive is built for high-performing {SUBJECT} tuition operations led by {TUTOR_NAME}.
              It unifies administration, communication, and academic tracking into one reliable workspace.
            </p>
          </div>
          <div className="feature-grid" style={{ marginTop: 20 }}>
            <article className="card feature-card">
              <h3>Operational Clarity</h3>
              <p>Track who attends, who pays, and who needs support without jumping across disconnected tools.</p>
            </article>
            <article className="card feature-card">
              <h3>Academic Visibility</h3>
              <p>Capture exam performance and feedback consistently to improve student outcomes over time.</p>
            </article>
            <article className="card feature-card">
              <h3>Scalable Foundation</h3>
              <p>As classes grow, StudyHive keeps workflows structured and simple for day-to-day decisions.</p>
            </article>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default AboutUs;