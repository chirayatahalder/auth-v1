import express from "express";
import jwt from "jsonwebtoken";

const app = express();

const SECRET_KEY = "npm install jsonwebtoken";

app.get("/", (req, res) => {
  const token = jwt.sign(
    {
      id: 1,
      email: "admin@gmail.com",
      password: "admin",
    },
    SECRET_KEY,
    {
      expiresIn: "15m",
    },
  );

  res.json({
    token,
  });
});

app.listen(3000, () => {
  console.log("Server Running...");
});
