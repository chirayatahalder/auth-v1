import useAuth from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();

  return <button onClick={login}>Login</button>;
}
