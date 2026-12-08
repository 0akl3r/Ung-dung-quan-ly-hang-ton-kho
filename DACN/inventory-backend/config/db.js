const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '123456',
  database: process.env.DB_NAME || 'inventory_db',
  ssl: process.env.DB_SSL === 'true'
    ? { rejectUnauthorized: true, verifyIdentity: true }
    : undefined,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Sử dụng Promise để dùng được async/await
const db = pool.promise();

module.exports = db;
