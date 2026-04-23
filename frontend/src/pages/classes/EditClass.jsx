import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getClassById, updateClass } from "../../services/classService";

const EditClass = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const load = async () => {
      const res = await getClassById(id);
      const data = res.data;
      setFormData({
        ...data,
        classDate: data.classDate ? new Date(data.classDate).toISOString().split("T")[0] : "",
      });
    };
    load();
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateClass(id, formData);
    navigate("/classes");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Edit Class</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Class Name</label><input name="className" value={formData.className || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Grade</label><input name="grade" value={formData.grade || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Class Date</label><input type="date" name="classDate" value={formData.classDate || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Start Time</label><input type="time" name="startTime" value={formData.startTime || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>End Time</label><input type="time" name="endTime" value={formData.endTime || ""} onChange={handleChange} required /></div>
          <div className="form-group"><label>Mode</label><select name="mode" value={formData.mode || "Physical"} onChange={handleChange}><option>Physical</option><option>Online</option></select></div>
          <div className="form-group"><label>Fee</label><input type="number" name="fee" value={formData.fee || ""} onChange={handleChange} /></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Update Class</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default EditClass;