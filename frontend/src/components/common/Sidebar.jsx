import { Link, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Students", path: "/students" },
    { label: "Classes", path: "/classes" },
    { label: "Attendance", path: "/attendance" },
    { label: "Payments", path: "/payments" },
    { label: "Exams", path: "/exams" },
  ];

  return (
    <aside
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "24px 18px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>StudyHive</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {menuItems.map((item) => {
          const active = location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                padding: "12px 14px",
                borderRadius: "12px",
                background: active ? "#2563eb" : "transparent",
                color: "#fff",
                fontWeight: active ? "700" : "500",
              }}
            >
              {item.label}
            </Link>
          );
        })}

        <button
          onClick={logout}
          style={{
            marginTop: "16px",
            padding: "12px 14px",
            borderRadius: "12px",
            border: "none",
            background: "#e2e8f0",
            color: "#0f172a",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;