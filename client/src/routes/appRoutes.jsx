import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import AdminDashboard from "../pages/auth/dashboard/AdminDashboard";
import LibrarianDashboard from "../pages/auth/dashboard/LibrarianDashboard";
import MemberDashboard from "../pages/auth/dashboard/MemberDashboard";
import ProtectedRoute from "../components/layout/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/librarian"
        element={
          <ProtectedRoute roles={["LIBRARIAN"]}>
            <LibrarianDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/member"
        element={
          <ProtectedRoute roles={["MEMBER"]}>
            <MemberDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
