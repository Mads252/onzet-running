import express from "express";
import cors from "cors";
import { db } from "./database.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
// Enable CORS for specific origins, might be better for security
// app.use(
//   cors({
//     origin: [
//       "http://localhost:19006", // Expo web
//       "http://localhost:3000",  // same-origin (optional)
//     ],
//   })
// )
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
  })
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

// Listen on port 3000 to check if the server is running, and log a message to the console
app.listen(3000, () => {
  console.log("API running on http://127.0.0.1:3000/users");
});
