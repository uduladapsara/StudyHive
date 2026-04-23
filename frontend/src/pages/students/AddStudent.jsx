import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { createStudent } from "../../services/studentService";

const AddStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",
    gender: "Male",
    school: "",
    grade: "",
    address: "",
    parentName: "",
    parentContact: "",
    email: "",
    status: "Active",
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createStudent(formData);
    navigate("/students");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Add Student</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Full Name</label><input name="fullName" value={formData.fullName} onChange={handleChange} required /></div>
          <div className="form-group"><label>Date of Birth</label><input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} /></div>
          <div className="form-group"><label>Gender</label><select name="gender" value={formData.gender} onChange={handleChange}><option>Male</option><option>Female</option><option>Other</option></select></div>
          <div className="form-group"><label>School</label><input name="school" value={formData.school} onChange={handleChange} /></div>
          <div className="form-group"><label>Grade</label><input name="grade" value={formData.grade} onChange={handleChange} required /></div>
          <div className="form-group"><label>Parent Name</label><input name="parentName" value={formData.parentName} onChange={handleChange} required /></div>
          <div className="form-group"><label>Parent Contact</label><input name="parentContact" value={formData.parentContact} onChange={handleChange} required /></div>
          <div className="form-group"><label>Email</label><input name="email" value={formData.email} onChange={handleChange} /></div>
          <div className="form-group"><label>Status</label><select name="status" value={formData.status} onChange={handleChange}><option>Active</option><option>Inactive</option></select></div>
          <div className="form-group" style={{ gridColumn: "1 / -1" }}><label>Address</label><textarea name="address" rows="4" value={formData.address} onChange={handleChange}></textarea></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Save Student</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddStudent;