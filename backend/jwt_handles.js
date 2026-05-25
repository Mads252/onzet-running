import jwt from "jsonwebtoken";

export function jwtSignToken(userID) {
  const token = jwt.sign({ userId: userID }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: "15s",
  });
  return token;
}

export function jwtVerifyToken(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    console.log("Token verified successfully:", decoded);
    return decoded;
  } catch (err) {
    console.error("Token verification failed:", err);
    return null;
  }
}
