const ExamTable = ({ exams, onDelete }) => {
  return (
    <div className="card" style={{ padding: "20px", overflowX: "auto" }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Exam Title</th>
            <th>Class</th>
            <th>Date</th>
            <th>Total Marks</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {exams.map((exam) => (
            <tr key={exam._id}>
              <td>{exam.examTitle}</td>
              <td>{exam.classId?.className}</td>
              <td>{exam.date ? new Date(exam.date).toLocaleDateString() : "-"}</td>
              <td>{exam.totalMarks}</td>
              <td>
                <button className="btn btn-danger" onClick={() => onDelete(exam._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamTable;