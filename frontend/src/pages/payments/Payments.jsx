import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { deletePayment, getPayments } from "../../services/paymentService";
import { formatDate, getStatusBadgeClass } from "../../utils/helpers";

const Payments = () => {
  const [payments, setPayments] = useState([]);

  const load = async () => {
    const res = await getPayments();
    setPayments(res.data || []);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this payment?")) return;
    await deletePayment(id);
    load();
  };

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Payments</h1><Link className="btn btn-primary" to="/payments/add">Add Payment</Link></div>
      <div className="card" style={{ padding: 20, overflowX: "auto" }}>
        <table className="data-table">
          <thead><tr><th>Student</th><th>Month</th><th>Year</th><th>Amount</th><th>Payment Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {payments.map((item) => (
              <tr key={item._id}>
                <td>{item.studentId?.fullName}</td>
                <td>{item.month}</td>
                <td>{item.year}</td>
                <td>Rs. {item.amount}</td>
                <td>{formatDate(item.paymentDate)}</td>
                <td><span className={getStatusBadgeClass(item.status)}>{item.status}</span></td>
                <td><button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Payments;