import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost", // or "mariadb" if using Docker
  user: "root",
  password: "password",
  database: "onzet",
  waitForConnections: true,
  connectionLimit: 10,
});
