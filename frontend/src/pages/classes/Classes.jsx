import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { deleteClass, getClasses } from "../../services/classService";

const Classes = () => {
  const [classes, setClasses] = useState([]);

  const loadClasses = async () => {
    const res = await getClasses();
    setClasses(res.data || []);
  };

  useEffect(() => { loadClasses(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this class?")) return;
    await deleteClass(id);
    loadClasses();
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Classes</h1>
        <Link className="btn btn-primary" to="/classes/add">Add Class</Link>
      </div>
      <div className="card" style={{ padding: 20, overflowX: "auto" }}>
        <table className="data-table">
          <thead><tr><th>Class Name</th><th>Subject</th><th>Grade</th><th>Mode</th><th>Fee</th><th>Actions</th></tr></thead>
          <tbody>
            {classes.map((item) => (
              <tr key={item._id}>
                <td>{item.className}</td><td>{item.subject}</td><td>{item.grade}</td><td>{item.mode}</td><td>Rs. {item.fee}</td>
                <td style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Link className="btn btn-secondary" to={`/classes/${item._id}`}>View</Link>
                  <Link className="btn btn-primary" to={`/classes/edit/${item._id}`}>Edit</Link>
                  <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Classes;