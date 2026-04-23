import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { SUBJECT, TUTOR_NAME } from "../../utils/constants";

const highlights = [
  "Real-time attendance records",
  "Centralized class and payment tracking",
  "Exam progress snapshots for each student",
];

const Home = () => {
  return (
    <MainLayout>
      <section className="section hero-section">
        <div className="container">
          <div className="hero-grid card">
            <div>
              <p className="hero-eyebrow">Student Operations Platform</p>
              <h1 className="hero-title">Run Your {SUBJECT} Academy With Precision</h1>
              <p className="hero-subtitle">
                StudyHive gives {TUTOR_NAME} a single command center to manage students,
                classes, attendance, payments, and exam outcomes without scattered spreadsheets.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" to="/login">
                  Open Dashboard
                </Link>
                <Link className="btn btn-secondary" to="/about">
                  Explore Features
                </Link>
              </div>
            </div>

            <div className="hero-panel">
              <h3>What You Can Monitor Daily</h3>
              <ul>
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/register" className="btn btn-ghost">
                Create New Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="feature-grid">
            <article className="card feature-card">
              <h3>Student Lifecycle</h3>
              <p>
                Add, update, and organize student profiles with guardian contacts and class status.
              </p>
            </article>
            <article className="card feature-card">
              <h3>Class Intelligence</h3>
              <p>
                Maintain class schedules, subject streams, and session details with one consistent workflow.
              </p>
            </article>
            <article className="card feature-card">
              <h3>Performance Control</h3>
              <p>
                Record marks, monitor trends, and identify learners who need extra support early.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card cta-card">
            <h2>Ready to Make Tuition Management Effortless?</h2>
            <p>
              Launch StudyHive and keep your operations clean, timely, and student-focused.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/register">
                Start With StudyHive
              </Link>
              <Link className="btn btn-secondary" to="/contact">
                Talk to Administration
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;