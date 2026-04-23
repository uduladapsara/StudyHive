import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { deleteStudent, getStudents } from "../../services/studentService";
import { formatDate, getStatusBadgeClass } from "../../utils/helpers";

const Students = () => {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data || []);
  };

  useEffect(() => { loadStudents(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Students</h1>
        <Link className="btn btn-primary" to="/students/add">Add Student</Link>
      </div>
      <div className="card" style={{ padding: 20, overflowX: "auto" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Grade</th><th>Parent</th><th>Joined</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.studentId}</td>
                <td>{student.fullName}</td>
                <td>{student.grade}</td>
                <td>{student.parentName}</td>
                <td>{formatDate(student.joinedDate)}</td>
                <td><span className={getStatusBadgeClass(student.status)}>{student.status}</span></td>
                <td style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Link className="btn btn-secondary" to={`/students/${student._id}`}>View</Link>
                  <Link className="btn btn-primary" to={`/students/edit/${student._id}`}>Edit</Link>
                  <button className="btn btn-danger" onClick={() => handleDelete(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Students;