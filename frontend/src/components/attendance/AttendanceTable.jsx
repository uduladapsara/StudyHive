const AttendanceTable = ({ records, onDelete }) => {
  return (
    <div className="card" style={{ padding: "20px", overflowX: "auto" }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Date</th>
            <th>Status</th>
            <th>Remarks</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((item) => (
            <tr key={item._id}>
              <td>{item.studentId?.fullName}</td>
              <td>{item.classId?.className}</td>
              <td>{item.date ? new Date(item.date).toLocaleDateString() : "-"}</td>
              <td>{item.status}</td>
              <td>{item.remarks}</td>
              <td>
                <button className="btn btn-danger" onClick={() => onDelete(item._id)}>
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

export default AttendanceTable;