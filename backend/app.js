import express from "express";
import cors from "cors";
import { db } from "./database.js";
import dotenv from "dotenv";
import crypto from "crypto";
import { jwtSignToken, jwtVerifyToken } from "./jwt_handles.js";
dotenv.config();
const app = express();
// app.use(cors());
app.use(express.json());

// const PORT = process.env.PORT || 3000;
const frontendUrl = process.env.FRONTEND_URL;
const backendUrl = process.env.BACKEND_URL;
const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: [backendUrl, frontendUrl],
    credentials: true, // supports_credentials
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Type"],
  }),
);

app.get("/users", async (_req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    console.log("Fetched users:", rows);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/login", async (req, res) => {
  console.log("Received login request with body:", req.body);
  // const session_selector = "key";
  // const session_verifier = "value";
  // const refreshToken = `${session_selector}.${session_verifier}`;
  // const [session_selector, session_verifier] = refreshToken.split(".");
  // const session_verifier_stored_hashed = "hashed_value"; // This should be retrieved from the database
  // const session_verifier_incomming_hashed = sha256(session_verifier);
  try {
    const session_opaqua_token = crypto.randomBytes(32).toString("hex");
    const session_selector = crypto.randomBytes(16).toString("hex");
    const userId = 1; // This should be the authenticated user's ID
    const refreshToken = `${session_selector}.${session_opaqua_token}`;
    const session_opaqua_token_hashed = crypto.createHash("sha256").update(session_opaqua_token).digest("hex");
    const jwt_token = jwtSignToken(userId);
    // const jwt_token = jwt.sign({ userId }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are requried" });
    }
    const [userAuth] = await db.query("SELECT `user_email`, `user_password` FROM `users` WHERE user_email = ? AND user_password = ?", [email, password]);
    if (userAuth.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    console.log("JWT", jwt_token);
    res.status(200).json({ jwt_token: jwt_token, success: true });
    // return res.json({ success: true });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      error: error?.message ?? "Something went wrong",
    });
  }
});

app.post("/signup", async (req, res) => {
  console.log("Received signup request with body:", req.body);

  const { firstName, lastName, email, password } = req.body;
  const username = "129";
  console.log("Received signup data:", { firstName, lastName, email, password });
  console.log("req.body:", req.body);
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    // const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Lets try");
    const [result] = await db.query("INSERT INTO `users`( `user_username`, `user_email`, `user_password`, `user_firstName`, `user_lastName`) VALUES (?, ?, ?, ?, ?)", [username, email, password, firstName, lastName]);
    console.log("User created:", result);
    res.status(201).json({ id: result.insertId, firstName, lastName, email });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      error: error?.message ?? "Something went wrong test",
    });
  }
});

app.listen(port, () => console.log(`Server running on port ${port}`));

app.post("/sessionCheck", (req, res) => {
  console.log("Received request for protected route");
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  console.log("#####", token);

  try {
    const decoded = jwtVerifyToken(token);
    console.log("Decoded token:", decoded);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    if (decoded.exp < Math.floor(Date.now() / 1000)) {
      return res.status(401).json({ message: "Token expired" });
    }

    res.json({ message: "Access granted", user: decoded });
  } catch (error) {
    console.error("Token verification failed:", error);
    res.status(401).json({ message: "Unauthorized" });
  }
});
