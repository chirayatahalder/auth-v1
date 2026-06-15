import { Navigate } from "react-router";

export default function ProtectedRoute({ isLogin, children }) {
  return <>{isLogin ? children : <Navigate to="/login" />}</>;
}
