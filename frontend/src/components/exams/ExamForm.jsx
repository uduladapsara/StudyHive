const ExamForm = ({
  formData,
  handleChange,
  handleSubmit,
  classes,
  buttonText = "Save Exam",
}) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Exam Title</label>
          <input name="examTitle" value={formData.examTitle || ""} onChange={handleChange} required />
        </div>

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
          <label>Date</label>
          <input type="date" name="date" value={formData.date || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Total Marks</label>
          <input type="number" name="totalMarks" value={formData.totalMarks || ""} onChange={handleChange} required />
        </div>

        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label>Comments</label>
          <textarea rows="4" name="comments" value={formData.comments || ""} onChange={handleChange} />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button className="btn btn-primary">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default ExamForm;