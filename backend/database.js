import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: "root",
  password: "password",
  database: "onzet",
  waitForConnections: true,
  connectionLimit: 10,
});
