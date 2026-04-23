import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { markAttendance } from "../../services/attendanceService";
import { getStudents } from "../../services/studentService";
import { getClasses } from "../../services/classService";

const MarkAttendance = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({ classId: "", studentId: "", date: "", status: "Present", remarks: "" });

  useEffect(() => {
    const load = async () => {
      const studentRes = await getStudents();
      const classRes = await getClasses();
      setStudents(studentRes.data || []);
      setClasses(classRes.data || []);
    };
    load();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await markAttendance(formData);
    navigate("/attendance");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Mark Attendance</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Class</label><select name="classId" value={formData.classId} onChange={handleChange} required><option value="">Select Class</option>{classes.map((c) => <option key={c._id} value={c._id}>{c.className}</option>)}</select></div>
          <div className="form-group"><label>Student</label><select name="studentId" value={formData.studentId} onChange={handleChange} required><option value="">Select Student</option>{students.map((s) => <option key={s._id} value={s._id}>{s.fullName}</option>)}</select></div>
          <div className="form-group"><label>Date</label><input type="date" name="date" value={formData.date} onChange={handleChange} required /></div>
          <div className="form-group"><label>Status</label><select name="status" value={formData.status} onChange={handleChange}><option>Present</option><option>Absent</option><option>Late</option></select></div>
          <div className="form-group" style={{ gridColumn: "1 / -1" }}><label>Remarks</label><textarea name="remarks" rows="4" value={formData.remarks} onChange={handleChange}></textarea></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Save Attendance</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default MarkAttendance;