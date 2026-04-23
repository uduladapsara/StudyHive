import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { createClass } from "../../services/classService";

const AddClass = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    className: "",
    subject: "Science",
    grade: "",
    classDate: "",
    startTime: "",
    endTime: "",
    mode: "Physical",
    fee: "",
    location: "",
    zoomLink: "",
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await createClass(formData);
    navigate("/classes");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Add Class</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Class Name</label><input name="className" value={formData.className} onChange={handleChange} required /></div>
          <div className="form-group"><label>Subject</label><input name="subject" value={formData.subject} onChange={handleChange} required /></div>
          <div className="form-group"><label>Grade</label><input name="grade" value={formData.grade} onChange={handleChange} required /></div>
          <div className="form-group"><label>Class Date</label><input type="date" name="classDate" value={formData.classDate} onChange={handleChange} required /></div>
          <div className="form-group"><label>Start Time</label><input type="time" name="startTime" value={formData.startTime} onChange={handleChange} required /></div>
          <div className="form-group"><label>End Time</label><input type="time" name="endTime" value={formData.endTime} onChange={handleChange} required /></div>
          <div className="form-group"><label>Mode</label><select name="mode" value={formData.mode} onChange={handleChange}><option>Physical</option><option>Online</option></select></div>
          <div className="form-group"><label>Fee</label><input type="number" name="fee" value={formData.fee} onChange={handleChange} /></div>
          <div className="form-group"><label>Location</label><input name="location" value={formData.location} onChange={handleChange} /></div>
          <div className="form-group"><label>Zoom Link</label><input name="zoomLink" value={formData.zoomLink} onChange={handleChange} /></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Save Class</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddClass;