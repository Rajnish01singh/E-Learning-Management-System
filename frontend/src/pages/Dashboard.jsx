
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="text-center mt-5">Loading dashboard...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case "admin":
      return <Navigate to="/admin-dashboard" replace />;

    case "instructor":
      return <Navigate to="/instructor-dashboard" replace />;

    case "student":
      return <Navigate to="/student-dashboard" replace />;

    default:
      return <Navigate to="/login" replace />;
  }
}

export default Dashboard;
