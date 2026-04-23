import MainLayout from "../../layouts/MainLayout";

const ContactUs = () => {
  return (
    <MainLayout>
      <section className="section">
        <div className="container">
          <div className="card page-intro">
            <h1>Contact StudyHive</h1>
            <p>
              For class inquiries, registration, and technical support, reach the StudyHive administration team.
            </p>
          </div>
          <div className="card cta-card" style={{ marginTop: 20 }}>
            <h2>Support Channels</h2>
            <p>Email: support@studyhive.lk</p>
            <p>Phone: +94 77 123 4567</p>
            <p>Hours: Monday to Saturday, 8:00 AM to 6:00 PM</p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default ContactUs;