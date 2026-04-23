import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getStudents } from "../../services/studentService";
import { getClasses } from "../../services/classService";
import { getAttendance } from "../../services/attendanceService";
import { getPayments } from "../../services/paymentService";
import { getExams } from "../../services/examService";

const Dashboard = () => {
  const [stats, setStats] = useState({ students: 0, classes: 0, attendance: 0, payments: 0, exams: 0 });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [students, classes, attendance, payments, exams] = await Promise.all([
          getStudents(),
          getClasses(),
          getAttendance(),
          getPayments(),
          getExams(),
        ]);

        setStats({
          students: students.count || students.data?.length || 0,
          classes: classes.count || classes.data?.length || 0,
          attendance: attendance.count || attendance.data?.length || 0,
          payments: payments.count || payments.data?.length || 0,
          exams: exams.count || exams.data?.length || 0,
        });
      } catch (error) {
        console.error(error);
      }
    };

    loadData();
  }, []);

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>
      <div className="dashboard-grid">
        <div className="card stat-card"><h3>Total Students</h3><p>{stats.students}</p></div>
        <div className="card stat-card"><h3>Total Classes</h3><p>{stats.classes}</p></div>
        <div className="card stat-card"><h3>Attendance Records</h3><p>{stats.attendance}</p></div>
        <div className="card stat-card"><h3>Payments</h3><p>{stats.payments}</p></div>
        <div className="card stat-card"><h3>Exams</h3><p>{stats.exams}</p></div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;