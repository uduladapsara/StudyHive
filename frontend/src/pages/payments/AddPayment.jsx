import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { createPayment } from "../../services/paymentService";
import { getStudents } from "../../services/studentService";
import { getClasses } from "../../services/classService";

const AddPayment = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({ studentId: "", classId: "", month: "", year: new Date().getFullYear(), amount: "", paymentDate: "", paymentMethod: "Cash", status: "Paid" });

  useEffect(() => {
    const load = async () => {
      const studentsRes = await getStudents();
      const classesRes = await getClasses();
      setStudents(studentsRes.data || []);
      setClasses(classesRes.data || []);
    };
    load();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await createPayment(formData);
    navigate("/payments");
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Add Payment</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group"><label>Student</label><select name="studentId" value={formData.studentId} onChange={handleChange} required><option value="">Select Student</option>{students.map((s) => <option key={s._id} value={s._id}>{s.fullName}</option>)}</select></div>
          <div className="form-group"><label>Class</label><select name="classId" value={formData.classId} onChange={handleChange}><option value="">Select Class</option>{classes.map((c) => <option key={c._id} value={c._id}>{c.className}</option>)}</select></div>
          <div className="form-group"><label>Month</label><input name="month" value={formData.month} onChange={handleChange} required /></div>
          <div className="form-group"><label>Year</label><input type="number" name="year" value={formData.year} onChange={handleChange} required /></div>
          <div className="form-group"><label>Amount</label><input type="number" name="amount" value={formData.amount} onChange={handleChange} required /></div>
          <div className="form-group"><label>Payment Date</label><input type="date" name="paymentDate" value={formData.paymentDate} onChange={handleChange} /></div>
          <div className="form-group"><label>Payment Method</label><select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}><option>Cash</option><option>Card</option><option>Bank Transfer</option><option>Online</option></select></div>
          <div className="form-group"><label>Status</label><select name="status" value={formData.status} onChange={handleChange}><option>Paid</option><option>Unpaid</option><option>Partial</option></select></div>
          <div style={{ gridColumn: "1 / -1" }}><button className="btn btn-primary">Save Payment</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddPayment;