const ClassForm = ({ formData, handleChange, handleSubmit, buttonText = "Save Class" }) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Class Name</label>
          <input name="className" value={formData.className || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input name="subject" value={formData.subject || "Science"} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Grade</label>
          <input name="grade" value={formData.grade || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Class Date</label>
          <input type="date" name="classDate" value={formData.classDate || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Start Time</label>
          <input type="time" name="startTime" value={formData.startTime || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>End Time</label>
          <input type="time" name="endTime" value={formData.endTime || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Mode</label>
          <select name="mode" value={formData.mode || "Physical"} onChange={handleChange}>
            <option>Physical</option>
            <option>Online</option>
          </select>
        </div>

        <div className="form-group">
          <label>Fee</label>
          <input type="number" name="fee" value={formData.fee || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input name="location" value={formData.location || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Zoom Link</label>
          <input name="zoomLink" value={formData.zoomLink || ""} onChange={handleChange} />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button className="btn btn-primary">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default ClassForm;