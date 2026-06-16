import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";

export default function PublicRoute({ children }) {
  const { isLogin } = useAuth();

  return <>{isLogin ? <Navigate to="/dashboard" /> : children}</>;
}
