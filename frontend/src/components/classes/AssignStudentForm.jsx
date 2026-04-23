const AssignStudentForm = ({
  students,
  selectedStudentId,
  setSelectedStudentId,
  handleAssign,
}) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <h3 style={{ marginBottom: "16px" }}>Assign Student to Class</h3>

      <div className="form-grid">
        <div className="form-group">
          <label>Select Student</label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
          >
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.fullName}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", alignItems: "end" }}>
          <button className="btn btn-primary" onClick={handleAssign}>
            Assign Student
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignStudentForm;