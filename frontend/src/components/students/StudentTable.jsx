import { Link } from "react-router-dom";

const StudentTable = ({ students, onDelete }) => {
  return (
    <div className="card" style={{ padding: "20px", overflowX: "auto" }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Grade</th>
            <th>Parent</th>
            <th>Contact</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.studentId}</td>
              <td>{student.fullName}</td>
              <td>{student.grade}</td>
              <td>{student.parentName}</td>
              <td>{student.parentContact}</td>
              <td>{student.status}</td>
              <td style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <Link className="btn btn-secondary" to={`/students/${student._id}`}>
                  View
                </Link>
                <Link className="btn btn-primary" to={`/students/edit/${student._id}`}>
                  Edit
                </Link>
                <button className="btn btn-danger" onClick={() => onDelete(student._id)}>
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

export default StudentTable;