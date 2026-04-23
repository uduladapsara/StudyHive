import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    phone: "",
  });
  const [error, setError] = useState("");
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <MainLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 560 }}>
          <div className="card" style={{ padding: 32 }}>
            <h1 style={{ marginBottom: 20 }}>Create Account</h1>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-group"><label>Name</label><input name="name" value={formData.name} onChange={handleChange} required /></div>
              <div className="form-group"><label>Email</label><input name="email" type="email" value={formData.email} onChange={handleChange} required /></div>
              <div className="form-group"><label>Password</label><input name="password" type="password" value={formData.password} onChange={handleChange} required /></div>
              <div className="form-group"><label>Role</label><select name="role" value={formData.role} onChange={handleChange}><option value="student">Student</option><option value="parent">Parent</option><option value="tutor">Tutor</option><option value="admin">Admin</option></select></div>
              <div className="form-group"><label>Phone</label><input name="phone" value={formData.phone} onChange={handleChange} /></div>
              <div style={{ gridColumn: "1 / -1" }}>
                {error && <p style={{ color: "#dc2626", marginBottom: 12 }}>{error}</p>}
                <button className="btn btn-primary" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Register;