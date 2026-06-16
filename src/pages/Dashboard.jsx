import useAuth from "../hooks/useAuth";

export default function Dashboard() {
  const { logout } = useAuth();

  return (
    <>
      <button onClick={logout}>Logout</button>
      <h1>Welcome to Dashboard</h1>
    </>
  );
}
