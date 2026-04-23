import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getStudentById } from "../../services/studentService";
import { formatDate } from "../../utils/helpers";

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await getStudentById(id);
      setStudent(res.data);
    };
    load();
  }, [id]);

  if (!student) return <DashboardLayout><p>Loading...</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Student Details</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <p><strong>Student ID:</strong> {student.studentId}</p>
        <p><strong>Full Name:</strong> {student.fullName}</p>
        <p><strong>Grade:</strong> {student.grade}</p>
        <p><strong>School:</strong> {student.school}</p>
        <p><strong>Parent:</strong> {student.parentName}</p>
        <p><strong>Contact:</strong> {student.parentContact}</p>
        <p><strong>Joined Date:</strong> {formatDate(student.joinedDate)}</p>
        <p><strong>Status:</strong> {student.status}</p>
      </div>
    </DashboardLayout>
  );
};

export default StudentDetails;