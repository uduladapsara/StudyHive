import { Link } from "react-router-dom";

const StudentCard = ({ student, onDelete }) => {
  return (
    <div className="card" style={{ padding: "20px" }}>
      <h3 style={{ marginBottom: "8px" }}>{student.fullName}</h3>
      <p><strong>ID:</strong> {student.studentId}</p>
      <p><strong>Grade:</strong> {student.grade}</p>
      <p><strong>Parent:</strong> {student.parentName}</p>
      <p><strong>Status:</strong> {student.status}</p>

      <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
        <Link className="btn btn-secondary" to={`/students/${student._id}`}>
          View
        </Link>
        <Link className="btn btn-primary" to={`/students/edit/${student._id}`}>
          Edit
        </Link>
        <button className="btn btn-danger" onClick={() => onDelete(student._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;