import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { deleteAttendance, getAttendance } from "../../services/attendanceService";
import { formatDate, getStatusBadgeClass } from "../../utils/helpers";

const Attendance = () => {
  const [records, setRecords] = useState([]);

  const load = async () => {
    const res = await getAttendance();
    setRecords(res.data || []);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await deleteAttendance(id);
    load();
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Attendance</h1><Link className="btn btn-primary" to="/attendance/mark">Mark Attendance</Link></div>
      <div className="card" style={{ padding: 20, overflowX: "auto" }}>
        <table className="data-table">
          <thead><tr><th>Student</th><th>Class</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {records.map((item) => (
              <tr key={item._id}>
                <td>{item.studentId?.fullName}</td>
                <td>{item.classId?.className}</td>
                <td>{formatDate(item.date)}</td>
                <td><span className={getStatusBadgeClass(item.status)}>{item.status}</span></td>
                <td><button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Attendance;