import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { createExam } from "../../services/examService";
import { getClasses } from "../../services/classService";

const AddExam = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({ examTitle: "", classId: "", date: "", totalMarks: "", comments: "" });

  useEffect(() => {
    const load = async () => {
      const res = await getClasses();
      setClasses(res.data || []);
    };
    load();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await createExam(formData);
    navigate("/exams");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Add Exam</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Exam Title</label><input name="examTitle" value={formData.examTitle} onChange={handleChange} required /></div>
          <div className="form-group"><label>Class</label><select name="classId" value={formData.classId} onChange={handleChange} required><option value="">Select Class</option>{classes.map((c) => <option key={c._id} value={c._id}>{c.className}</option>)}</select></div>
          <div className="form-group"><label>Date</label><input type="date" name="date" value={formData.date} onChange={handleChange} required /></div>
          <div className="form-group"><label>Total Marks</label><input type="number" name="totalMarks" value={formData.totalMarks} onChange={handleChange} required /></div>
          <div className="form-group" style={{ gridColumn: "1 / -1" }}><label>Comments</label><textarea name="comments" rows="4" value={formData.comments} onChange={handleChange}></textarea></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Save Exam</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddExam;