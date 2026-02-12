import mysql from 'mysql2/promise'

const pool = await mysql.createPool({
  host: process.env.DB_HOST,
  user: 'debian-sys-maint',
  password: 'yoJxhMEmW0tF1MbY',
  database: 'frontend_backend_task',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})
console.log("✅ MySQL connected successfully");
export default pool 