import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { addMarks, getExams } from "../../services/examService";
import { getStudents } from "../../services/studentService";

const AddMarks = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ examId: "", studentId: "", marks: "", grade: "", feedback: "" });

  useEffect(() => {
    const load = async () => {
      const examRes = await getExams();
      const studentRes = await getStudents();
      setExams(examRes.data || []);
      setStudents(studentRes.data || []);
    };
    load();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMarks(formData.examId, {
      studentId: formData.studentId,
      marks: Number(formData.marks),
      grade: formData.grade,
      feedback: formData.feedback,
    });
    navigate("/exams");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Add Marks</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Exam</label><select name="examId" value={formData.examId} onChange={handleChange} required><option value="">Select Exam</option>{exams.map((e) => <option key={e._id} value={e._id}>{e.examTitle}</option>)}</select></div>
          <div className="form-group"><label>Student</label><select name="studentId" value={formData.studentId} onChange={handleChange} required><option value="">Select Student</option>{students.map((s) => <option key={s._id} value={s._id}>{s.fullName}</option>)}</select></div>
          <div className="form-group"><label>Marks</label><input type="number" name="marks" value={formData.marks} onChange={handleChange} required /></div>
          <div className="form-group"><label>Grade</label><input name="grade" value={formData.grade} onChange={handleChange} /></div>
          <div className="form-group" style={{ gridColumn: "1 / -1" }}><label>Feedback</label><textarea name="feedback" rows="4" value={formData.feedback} onChange={handleChange}></textarea></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Save Marks</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddMarks;