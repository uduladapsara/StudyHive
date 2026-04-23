import { Link } from "react-router-dom";

const ClassTable = ({ classes, onDelete }) => {
  return (
    <div className="card" style={{ padding: "20px", overflowX: "auto" }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Class Name</th>
            <th>Subject</th>
            <th>Grade</th>
            <th>Date</th>
            <th>Mode</th>
            <th>Fee</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {classes.map((item) => (
            <tr key={item._id}>
              <td>{item.className}</td>
              <td>{item.subject}</td>
              <td>{item.grade}</td>
              <td>{item.classDate ? new Date(item.classDate).toLocaleDateString() : "-"}</td>
              <td>{item.mode}</td>
              <td>Rs. {item.fee}</td>
              <td style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <Link className="btn btn-secondary" to={`/classes/${item._id}`}>
                  View
                </Link>
                <Link className="btn btn-primary" to={`/classes/edit/${item._id}`}>
                  Edit
                </Link>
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

export default ClassTable;