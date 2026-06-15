import { Routes, Route } from "react-router";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
export default function AppRoutes({ isLogin, setIsLogin }) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PublicRoute isLogin={isLogin}>
            {" "}
            <Login setIsLogin={setIsLogin} />
          </PublicRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isLogin={isLogin}>
            <Dashboard setIsLogin={setIsLogin} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoute isLogin={isLogin}>
            {" "}
            <Login setIsLogin={setIsLogin} />
          </PublicRoute>
        }
      />
    </Routes>
  );
}
