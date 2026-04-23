import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Home from "../pages/public/Home";
import AboutUs from "../pages/public/AboutUs";
import ContactUs from "../pages/public/ContactUs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import Students from "../pages/students/Students";
import AddStudent from "../pages/students/AddStudent";
import EditStudent from "../pages/students/EditStudent";
import StudentDetails from "../pages/students/StudentDetails";
import Classes from "../pages/classes/Classes";
import AddClass from "../pages/classes/AddClass";
import EditClass from "../pages/classes/EditClass";
import ClassDetails from "../pages/classes/ClassDetails";
import Attendance from "../pages/attendance/Attendance";
import MarkAttendance from "../pages/attendance/MarkAttendance";
import Payments from "../pages/payments/Payments";
import AddPayment from "../pages/payments/AddPayment";
import Exams from "../pages/exams/Exams";
import AddExam from "../pages/exams/AddExam";
import AddMarks from "../pages/exams/AddMarks";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

      <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
      <Route path="/students/add" element={<ProtectedRoute><AddStudent /></ProtectedRoute>} />
      <Route path="/students/edit/:id" element={<ProtectedRoute><EditStudent /></ProtectedRoute>} />
      <Route path="/students/:id" element={<ProtectedRoute><StudentDetails /></ProtectedRoute>} />

      <Route path="/classes" element={<ProtectedRoute><Classes /></ProtectedRoute>} />
      <Route path="/classes/add" element={<ProtectedRoute><AddClass /></ProtectedRoute>} />
      <Route path="/classes/edit/:id" element={<ProtectedRoute><EditClass /></ProtectedRoute>} />
      <Route path="/classes/:id" element={<ProtectedRoute><ClassDetails /></ProtectedRoute>} />

      <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
      <Route path="/attendance/mark" element={<ProtectedRoute><MarkAttendance /></ProtectedRoute>} />

      <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
      <Route path="/payments/add" element={<ProtectedRoute><AddPayment /></ProtectedRoute>} />

      <Route path="/exams" element={<ProtectedRoute><Exams /></ProtectedRoute>} />
      <Route path="/exams/add" element={<ProtectedRoute><AddExam /></ProtectedRoute>} />
      <Route path="/exams/add-marks" element={<ProtectedRoute><AddMarks /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;