export default function Dashboard({ setIsLogin }) {
  const handleLogOut = () => {
    setIsLogin(false);
    localStorage.setItem("isLogin", "false");
  };

  return (
    <>
      <button onClick={handleLogOut}>Logout</button>
      <h1>Welcome to Dashboard</h1>
    </>
  );
}
