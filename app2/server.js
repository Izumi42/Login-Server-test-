import express from "express";
import { createClient } from "redis";
import cookieParser from "cookie-parser";

const app = express();

app.use(cookieParser());

const redisClient = createClient();

redisClient.on("error", (err) => {
  console.log("Redis Error:", err);
});

await redisClient.connect();

app.get("/profile", async (req, res) => {
  const sessionId = req.cookies.sessionId;

  if (!sessionId) {
    return res.status(401).json({
      error: "No session found",
    });
  }

  const session = await redisClient.get(`session:${sessionId}`);

  if (!session) {
    return res.status(401).json({
      error: "Invalid session",
    });
  }

  const userData = JSON.parse(session);

  res.json({
    success: true,
    user: userData,
  });
});

app.listen(3002, () => {
  console.log("App 2 is running on port 3002");
});