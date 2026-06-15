import { useNavigate } from "react-router";

export default function Login({ setIsLogin }) {
  const navigate = useNavigate();

  function handleLogIn() {
    setIsLogin(true);
    localStorage.setItem("isLogin", "true");
    navigate("/dashboard");
  }

  return <button onClick={handleLogIn}>Login</button>;
}
