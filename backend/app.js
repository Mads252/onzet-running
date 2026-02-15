import express from "express";
import cors from "cors";
import { db } from "./database.js";
import dotenv from "dotenv";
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

// app.use(
//   cors({
//     origin: [
//       backendUrl, // Expo web
//       frontendUrl, // same-origin (optional)
//     ],
//     supports_credentials: true,
//   })
// );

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

// Listen on port 3000 to check if the server is running, and log a message to the console
// app.listen(3000, () => {
//   console.log("API running on http://127.0.0.1:3000/users");
// });

app.post("/login", async (req, res) => {
  console.log("man i HOPE THIS WORKS");
  console.log("Received login request with body:", req.body);
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are requried" });
    }
    const [userAuth] = await db.query("SELECT `user_email`, `user_password` FROM `users` WHERE user_email = ? AND user_password = ?", [email, password]);
    if (userAuth.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    console.log("redicreting to home");
    res.status(200).json({ message: "Login successful", success: true });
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
