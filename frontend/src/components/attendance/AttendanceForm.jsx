const AttendanceForm = ({
  formData,
  handleChange,
  handleSubmit,
  students,
  classes,
  buttonText = "Save Attendance",
}) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Class</label>
          <select name="classId" value={formData.classId || ""} onChange={handleChange} required>
            <option value="">Select Class</option>
            {classes.map((item) => (
              <option key={item._id} value={item._id}>
                {item.className}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Student</label>
          <select name="studentId" value={formData.studentId || ""} onChange={handleChange} required>
            <option value="">Select Student</option>
            {students.map((item) => (
              <option key={item._id} value={item._id}>
                {item.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input type="date" name="date" value={formData.date || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status || "Present"} onChange={handleChange}>
            <option>Present</option>
            <option>Absent</option>
            <option>Late</option>
          </select>
        </div>

        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label>Remarks</label>
          <textarea rows="4" name="remarks" value={formData.remarks || ""} onChange={handleChange} />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button className="btn btn-primary">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default AttendanceForm;