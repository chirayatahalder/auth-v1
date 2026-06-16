import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { isLogin } = useAuth();

  return <>{isLogin ? children : <Navigate to="/login" />}</>;
}
