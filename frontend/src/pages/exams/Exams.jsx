import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { deleteExam, getExams } from "../../services/examService";
import { formatDate } from "../../utils/helpers";

const Exams = () => {
  const [exams, setExams] = useState([]);

  const load = async () => {
    const res = await getExams();
    setExams(res.data || []);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this exam?")) return;
    await deleteExam(id);
    load();
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Exams</h1><div style={{ display: "flex", gap: 12 }}><Link className="btn btn-secondary" to="/exams/add-marks">Add Marks</Link><Link className="btn btn-primary" to="/exams/add">Add Exam</Link></div></div>
      <div className="card" style={{ padding: 20, overflowX: "auto" }}>
        <table className="data-table">
          <thead><tr><th>Exam Title</th><th>Class</th><th>Date</th><th>Total Marks</th><th>Actions</th></tr></thead>
          <tbody>
            {exams.map((exam) => (
              <tr key={exam._id}>
                <td>{exam.examTitle}</td>
                <td>{exam.classId?.className}</td>
                <td>{formatDate(exam.date)}</td>
                <td>{exam.totalMarks}</td>
                <td><button className="btn btn-danger" onClick={() => handleDelete(exam._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Exams;