import express from "express";

const app = express();

function authMiddlware(req, res, next) {
  const isLogin = req.query.isLogin;

  if (isLogin) {
    console.log("user Logged In");
    next();
  } else {
    console.log("User Not Logged in");
    res.send("Unauthorized");
  }
}

app.get("/dashboard", authMiddlware, (req, res) => {
  res.send("Welcome to dashboard");
});

app.listen(3000, () => {
  console.log("Server Running...");
});
