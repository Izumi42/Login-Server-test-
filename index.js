import express from "express";
import { v4 as uuidv4 } from "uuid";
import { createClient } from "redis";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());

const redisClient = createClient();

redisClient.on("error", (err) => {
  console.log("Redis Error:", err);
});

await redisClient.connect();

const user = {
  id: "1",
  email: "bleh6767@gmail.com",
  password: "676767",
};

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (email !== user.email || password !== user.password) {
    return res.status(401).json({
      error: "Invalid Login Attempt!",
    });
  }

  const sessionId = uuidv4();

  await redisClient.set(
    `session:${sessionId}`,
    JSON.stringify({
      userId: user.id,
      email: user.email,
    }),
    {
      EX: 3600,
    }
  );sessionId

  res.cookie("sessionID", sessionId, {
    httpOnly: true,
    maxAge: 60 * 60 * 1000,
  });
  res.json({
    success: true,
    message: "logged in successfully!",
  });
});

app.get("/verify", async (req, res) => {
  const sessionId = req.cookies.sessionId;

  if (!sessionId) {
    return res.status(400).json({
      error: "Session ID is required!",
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

app.listen(3000, () => {
  console.log("SSO server running on port 3000");
});