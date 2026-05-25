import express from "express";
import cors from "cors";
import { db } from "./database.js";
import dotenv from "dotenv";
import crypto from "crypto";
import bcrypt from "bcrypt";
import { jwtSignToken, jwtVerifyToken } from "./jwt_handles.js";
dotenv.config();
const app = express();
// app.use(cors());
app.use(express.json());

// const PORT = process.env.PORT || 3000;
const frontendUrl = process.env.FRONTEND_URL;
const backendUrl = process.env.BACKEND_URL;
const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`Server running on port ${port}`));

app.use(
  cors({
    origin: [backendUrl, frontendUrl],
    credentials: true, // supports_credentials
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Type"],
  }),
);

app.get("/health", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Health check failed:", error);
    return res.status(500).json({ ok: false });
  }
});

app.get("/users", async (_req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    console.log("Fetched users:", rows);
    return res.json(rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// ################### Login, Signup, Logout #####################

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are requried" });
    }
    const [userAuth] = await db.query(
      "SELECT `user_email`, `user_password` FROM `users` WHERE user_email = ?",
      [email],
    );
    if (userAuth.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const passwordHashCompare = await bcrypt.compare(
      password,
      userAuth[0].user_password,
    );
    if (!passwordHashCompare) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const [user_pk] = await db.query(
      "SELECT `user_pk` FROM `users` WHERE user_email = ?",
      [email],
    );
    const session_opaqua_token = crypto.randomBytes(32).toString("hex");
    const session_selector = crypto.randomBytes(16).toString("hex");
    const userId = user_pk[0].user_pk; // This should be the authenticated user's ID
    const session_opaqua_token_hashed = crypto
      .createHash("sha256")
      .update(session_opaqua_token)
      .digest("hex");
    const sessionCreatedAt = new Date(Date.now());
    const sessionExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
    const jwt_token = jwtSignToken(userId);
    const refreshToken = `${session_selector}.${session_opaqua_token}`;

    await db.query(
      "INSERT INTO `sessions` (`session_selector`, `session_verifer_hash`, `session_created_at`, `session_expired_at`, `user_fk`) VALUES (?, ?, ?, ?, ?)",
      [
        session_selector,
        session_opaqua_token_hashed,
        sessionCreatedAt,
        sessionExpiry,
        userId,
      ],
    );
    return res.status(200).json({
      jwt_token: jwt_token,
      success: true,
      refreshToken: refreshToken,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      error: error?.message ?? "Something went wrong",
    });
  }
});

app.post("/signup", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  const username = "129";
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const [result] = await db.query(
      "INSERT INTO `users`( `user_username`, `user_email`, `user_password`, `user_firstName`, `user_lastName`) VALUES (?, ?, ?, ?, ?)",
      [username, email, hashedPassword, firstName, lastName],
    );

    return res
      .status(201)
      .json({ id: result.insertId, firstName, lastName, email });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      error: error?.message ?? "Something went wrong test",
    });
  }
});

app.post("/logout", async (req, res) => {
  try {
    // const authHeader = req.headers.authorization;
    // const token = authHeader?.split(" ")[1];
    // const decoded = jwtVerifyToken(token);
    const { refreshToken } = req.body;
    const [session_selector] = refreshToken.split(".");
    // if (!decoded) {
    //   return res.status(401).json({ message: "Unauthorized" });
    // }
    // const userId = decoded.userId;

    // await db.query("DELETE FROM `sessions` WHERE user_fk = ?", [userId]);
    await db.query(
      "UPDATE sessions SET session_revoked_at = NOW() WHERE session_selector = ?",
      [session_selector],
    );
    return res
      .status(200)
      .json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return res
      .status(500)
      .json({ error: error?.message ?? "Something went wrong" });
  }
});

// ############# Sessions, Tokens ###############

app.get("/getUserInSession", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];
    const decoded = jwtVerifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = decoded.userId;
    const [userInfo] = await db.query(
      "SELECT `user_username`, `user_firstName`, `user_lastName` FROM `users` WHERE user_pk = ?",
      [userId],
    );
    return res.json({ user: userInfo });
  } catch (err) {
    console.error("Error fetching user in session:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/sessionCheck", async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  try {
    const decoded = jwtVerifyToken(token);

    // Check if the token is valid and not expired
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    if (decoded.exp < Date.now() / 1000) {
      return res.status(401).json({ message: "Token expired" });
    }

    res.json({ message: "Access granted", user: decoded });
  } catch (error) {
    console.error("Error verifying token:", error);
    return res.status(401).json({ message: "Unauthorized" });
  }
});

app.post("/refreshToken", async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const [session_selector, session_verifier] = refreshToken.split(".");

    // const [fetchedSession] = await db.query("SELECT * FROM `sessions` WHERE session_selector = ?", [session_selector]);
    const [fetchedSession] = await db.query(
      "SELECT * FROM sessions WHERE session_selector = ? AND session_revoked_at IS NULL AND session_expired_at > NOW() LIMIT 1;",
      [session_selector],
    );
    const session_expired = fetchedSession[0].session_expired_at;
    const session_expired_timestamp = new Date(session_expired).getTime();
    const storedHashFromDB = fetchedSession[0].session_verifer_hash;

    if (session_expired_timestamp < Date.now()) {
      // redirect to login, where they can login again
      // Find a way to delete the expired session from the database, may with triggers

      return res.status(401).json({ message: "Session expired" });
    }
    if (!refreshToken) {
      return res.status(400).json({ error: "Refresh token is required" });
    }

    const session_verifier_hashed = crypto
      .createHash("sha256")
      .update(session_verifier)
      .digest("hex");
    if (session_verifier_hashed !== fetchedSession[0].session_verifer_hash) {
      return res.status(401).json({ message: "Invalid session verifier" });
    }

    // A way to prevent timing attacks, by comparing the hashes in a way that takes the same amount of
    // time regardless of when the first difference is found

    if (
      !crypto.timingSafeEqual(
        Buffer.from(session_verifier_hashed, "hex"),
        Buffer.from(storedHashFromDB, "hex"),
      )
    ) {
      return res.status(401).json({ message: "Invalid token" });
    }

    const userId = fetchedSession[0].user_fk;
    const newJwtToken = jwtSignToken(userId);

    return res.json({ jwt_token: newJwtToken });
  } catch (error) {
    console.error("Error refreshing token:", error);

    return res.status(500).json({ error: "Internal server error" });
  }
});

// ################### Run result stats ###########################

app.post("/run-result", async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];
  try {
    const decoded = jwtVerifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = decoded.userId;
    console.log("UserId:", userId);
    const { runData } = req.body;
    const elapsedSecondsRun = runData?.elapsedSeconds;
    const paceTimeRun = runData?.paceTime;
    const totalRunDistance = runData?.totalRunDistance;
    const totalRunDistanceThreeDecimal = totalRunDistance.toFixed(3);
    const startedAt = runData?.startedAt;
    const endedAt = runData?.endedAt;

    await db.query(
      "INSERT INTO `run_results`( `user_fk`, `run_distance`, `run_pace`, `run_time`, `run_start_time`, `run_end_time`) VALUES (?,?,?,?, FROM_UNIXTIME(?), FROM_UNIXTIME(?));",
      [
        userId,
        totalRunDistanceThreeDecimal,
        paceTimeRun,
        elapsedSecondsRun,
        startedAt,
        endedAt,
      ],
    );
  } catch (error) {
    console.error("Run failed to be saved:", error);
    return res.status(500).json({ error: "Run result failed" });
  }
});

// ################### Friends stats km ###########################
app.get("/friends-stats", async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];
  try {
    const decoded = jwtVerifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = decoded.userId;

    const [getFriendsStats] = await db.query(
      "SELECT u.user_username, SUM(rr.run_distance) AS total_distance FROM friendships f JOIN users u ON u.user_pk = CASE WHEN f.friendship_requester_user_fk = ? THEN f.friendship_receiver_user_fk ELSE f.friendship_requester_user_fk END LEFT JOIN run_results rr ON rr.user_fk = u.user_pk WHERE f.friendship_requester_user_fk = ? OR f.friendship_receiver_user_fk = ? GROUP BY u.user_pk, u.user_username;",
      [userId, userId, userId],
    );
    console.log("All Friends and Stats:", getFriendsStats);
    return res.json({ getFriendsStats });
  } catch (error) {
    console.error("Error fetching friends stats:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// ################### Personal stats km ###########################
app.get("/personal-stats", async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];
  console.log("Received token for personal stats:", token);
  console.log("authHeader:", authHeader);
  try {
    const decoded = jwtVerifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = decoded.userId;
    // const userId = 7;
    const [getPersonalStats] = await db.query(
      "SELECT SUM(run_distance) AS total_distance, AVG(run_pace) AS average_pace, SUM(run_time) AS total_time FROM run_results WHERE user_fk = ?",
      [userId],
    );
    console.log("Personal stats:", getPersonalStats);
    return res.json({ getPersonalStats });
  } catch (error) {
    console.error("Error fetching personal stats:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// ################### Profile Page ###########################

app.get("/profileInfo", async (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  try {
    const decoded = jwtVerifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = decoded.userId;
    console.log("UserId for profile info:", userId);
    const [profileInfo] = await db.query(
      "SELECT user_username, user_firstname, user_lastname FROM users WHERE user_pk = ?",
      [userId],
    );
    const [friendshipRows] = await db.query(
      `SELECT COUNT(*) FROM friendships WHERE ( friendship_requester_user_fk = ? OR friendship_receiver_user_fk = ?) AND friendship_status = 'accepted' AND friendship_deleted_at IS NULL`,
      [userId, userId],
    );
    const friendCount = friendshipRows[0]["COUNT(*)"];
    console.log("Fetched profile info:", profileInfo);
    console.log("Fetched friendship rows:", friendCount);
    return res.json({ profileInfo, friendCount });
  } catch (error) {
    console.error("Error fetching profile info:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Use for friend list. gives id and username and so on

// const [friendshipRows] = await db.query(
//   `SELECT
//       f.friendship_pk,
//       f.friendship_status,
//       f.friendship_created_at,
//       u.user_pk,
//       u.user_username,
//       u.user_firstname,
//       u.user_lastname
//    FROM friendships f
//    JOIN users u
//      ON u.user_pk = CASE
//                       WHEN f.friendship_requester_user_fk = ? THEN f.friendship_receiver_user_fk
//                       ELSE f.friendship_requester_user_fk
//                     END
//    WHERE (
//           f.friendship_requester_user_fk = ?
//           OR f.friendship_receiver_user_fk = ?
//          )
//      AND f.friendship_status = 'accepted'
//      AND f.friendship_deleted_at IS NULL`,
//   [userId, userId, userId]
// );
