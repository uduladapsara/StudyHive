import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getStudentById, updateStudent } from "../../services/studentService";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const load = async () => {
      const res = await getStudentById(id);
      setFormData(res.data);
    };
    load();
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateStudent(id, formData);
    navigate("/students");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Edit Student</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Full Name</label><input name="fullName" value={formData.fullName || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Grade</label><input name="grade" value={formData.grade || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>School</label><input name="school" value={formData.school || ""} onChange={handleChange} /></div>
          <div className="form-group"><label>Parent Name</label><input name="parentName" value={formData.parentName || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Parent Contact</label><input name="parentContact" value={formData.parentContact || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Status</label><select name="status" value={formData.status || "Active"} onChange={handleChange}><option>Active</option><option>Inactive</option></select></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Update Student</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default EditStudent;