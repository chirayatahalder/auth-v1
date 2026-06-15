import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("isLogin") === "true",
  );

  return <AppRoutes isLogin={isLogin} setIsLogin={setIsLogin} />;
}
