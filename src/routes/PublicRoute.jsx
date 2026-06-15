import { Navigate } from "react-router";

export default function PublicRoute({ isLogin, children }) {
  return <>{isLogin ? <Navigate to="/dashboard" /> : children}</>;
}
