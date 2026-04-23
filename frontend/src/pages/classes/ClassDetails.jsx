import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getClassById } from "../../services/classService";
import { formatDate } from "../../utils/helpers";

const ClassDetails = () => {
  const { id } = useParams();
  const [classItem, setClassItem] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await getClassById(id);
      setClassItem(res.data);
    };
    load();
  }, [id]);

  if (!classItem) return <DashboardLayout><p>Loading...</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="page-header"><h1>Class Details</h1></div>
      <div className="card" style={{ padding: 24 }}>
        <p><strong>Name:</strong> {classItem.className}</p>
        <p><strong>Subject:</strong> {classItem.subject}</p>
        <p><strong>Grade:</strong> {classItem.grade}</p>
        <p><strong>Date:</strong> {formatDate(classItem.classDate)}</p>
        <p><strong>Time:</strong> {classItem.startTime} - {classItem.endTime}</p>
        <p><strong>Mode:</strong> {classItem.mode}</p>
        <p><strong>Fee:</strong> Rs. {classItem.fee}</p>
      </div>
    </DashboardLayout>
  );
};

export default ClassDetails;