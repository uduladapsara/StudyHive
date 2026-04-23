const StudentForm = ({ formData, handleChange, handleSubmit, buttonText = "Save Student" }) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input name="fullName" value={formData.fullName || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" name="dateOfBirth" value={formData.dateOfBirth || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={formData.gender || "Male"} onChange={handleChange}>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>School</label>
          <input name="school" value={formData.school || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Grade</label>
          <input name="grade" value={formData.grade || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Parent Name</label>
          <input name="parentName" value={formData.parentName || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Parent Contact</label>
          <input name="parentContact" value={formData.parentContact || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input name="email" value={formData.email || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status || "Active"} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label>Address</label>
          <textarea
            rows="4"
            name="address"
            value={formData.address || ""}
            onChange={handleChange}
          />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button className="btn btn-primary">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;