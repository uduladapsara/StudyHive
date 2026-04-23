const PaymentForm = ({
  formData,
  handleChange,
  handleSubmit,
  students,
  classes,
  buttonText = "Save Payment",
}) => {
  return (
    <div className="card" style={{ padding: "24px" }}>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student</label>
          <select name="studentId" value={formData.studentId || ""} onChange={handleChange} required>
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Class</label>
          <select name="classId" value={formData.classId || ""} onChange={handleChange}>
            <option value="">Select Class</option>
            {classes.map((item) => (
              <option key={item._id} value={item._id}>
                {item.className}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Month</label>
          <input name="month" value={formData.month || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Year</label>
          <input type="number" name="year" value={formData.year || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input type="number" name="amount" value={formData.amount || ""} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Payment Date</label>
          <input type="date" name="paymentDate" value={formData.paymentDate || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select name="paymentMethod" value={formData.paymentMethod || "Cash"} onChange={handleChange}>
            <option>Cash</option>
            <option>Card</option>
            <option>Bank Transfer</option>
            <option>Online</option>
          </select>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status || "Paid"} onChange={handleChange}>
            <option>Paid</option>
            <option>Unpaid</option>
            <option>Partial</option>
          </select>
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button className="btn btn-primary">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;