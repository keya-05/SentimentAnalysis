import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME || "myDefaultDb"
});

(async () => {
  try {
    const connection = await db.getConnection();
    console.log(' Connection established!');
    connection.release(); 
  } catch (err: any) {
    console.error(' DB connection failed:', err.message);
  }
})();

export default db;
