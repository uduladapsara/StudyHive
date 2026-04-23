import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <MainLayout>
      <section className="section">
        <div className="container" style={{ maxWidth: 500 }}>
          <div className="card" style={{ padding: 32 }}>
            <h1 style={{ marginBottom: 20 }}>Login</h1>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label>Password</label>
                <input name="password" type="password" value={formData.password} onChange={handleChange} required />
              </div>
              {error && <p style={{ color: "#dc2626", marginTop: 12 }}>{error}</p>}
              <button className="btn btn-primary" style={{ marginTop: 20, width: "100%" }} disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Login;