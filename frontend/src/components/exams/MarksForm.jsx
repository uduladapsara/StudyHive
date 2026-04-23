const MarksForm = ({
  formData,
  handleChange,
  handleSubmit,
  exams,
  students,
  buttonText = "Save Marks",
}) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Exam</label>
          <select name="examId" value={formData.examId || ""} onChange={handleChange} required>
            <option value="">Select Exam</option>
            {exams.map((exam) => (
              <option key={exam._id} value={exam._id}>
                {exam.examTitle}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Student</label>
          <select name="studentId" value={formData.studentId || ""} onChange={handleChange} required>
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Marks</label>
          <input type="number" name="marks" value={formData.marks || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Grade</label>
          <input name="grade" value={formData.grade || ""} onChange={handleChange} />
        </div>

        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label>Feedback</label>
          <textarea rows="4" name="feedback" value={formData.feedback || ""} onChange={handleChange} />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button className="btn btn-primary">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default MarksForm;