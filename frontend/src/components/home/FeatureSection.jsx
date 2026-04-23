const features = [
  {
    title: "Student Management",
    text: "Add, update, view, and organize student records easily.",
  },
  {
    title: "Class Scheduling",
    text: "Create Science classes and assign students properly.",
  },
  {
    title: "Attendance Tracking",
    text: "Mark daily attendance and monitor student presence.",
  },
  {
    title: "Payment Management",
    text: "Track monthly tuition fees and payment status.",
  },
  {
    title: "Exam Results",
    text: "Store marks and monitor student academic progress.",
  },
  {
    title: "Professional Dashboard",
    text: "See all key information in a clean admin dashboard.",
  },
];

const FeatureSection = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Core Features</h1>
        </div>

        <div className="dashboard-grid">
          {features.map((feature, index) => (
            <div key={index} className="card stat-card">
              <h3>{feature.title}</h3>
              <p style={{ fontSize: "15px", fontWeight: "400", color: "#475569" }}>
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;