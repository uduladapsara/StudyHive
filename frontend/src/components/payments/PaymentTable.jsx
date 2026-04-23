const PaymentTable = ({ payments, onDelete }) => {
  return (
    <div className="card" style={{ padding: "20px", overflowX: "auto" }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Month</th>
            <th>Year</th>
            <th>Amount</th>
            <th>Payment Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((item) => (
            <tr key={item._id}>
              <td>{item.studentId?.fullName}</td>
              <td>{item.classId?.className}</td>
              <td>{item.month}</td>
              <td>{item.year}</td>
              <td>Rs. {item.amount}</td>
              <td>{item.paymentDate ? new Date(item.paymentDate).toLocaleDateString() : "-"}</td>
              <td>{item.status}</td>
              <td>
                <button className="btn btn-danger" onClick={() => onDelete(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentTable;