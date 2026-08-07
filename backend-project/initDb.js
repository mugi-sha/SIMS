const mysql = require("mysql2");
const fs = require("fs");
require("dotenv").config();

// Connect without database first to create it
const conn = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

conn.connect((err) => {
  if (err) {
    console.error("❌ Failed to connect to MySQL:", err.message);
    process.exit(1);
  }
  console.log("✓ Connected to MySQL");

  // Read schema file
  const schema = fs.readFileSync("./database/schema.sql", "utf8");

  // Execute each SQL statement
  const statements = schema.split(";").filter((s) => s.trim());

  let completed = 0;
  statements.forEach((stmt, idx) => {
    conn.query(stmt, (err) => {
      if (err) {
        console.error(`❌ Error executing statement ${idx + 1}:`, err.message);
      } else {
        console.log(`✓ Statement ${idx + 1} executed`);
      }
      completed++;

      if (completed === statements.length) {
        console.log("\n✅ Database initialized successfully!");
        console.log("Default credentials:");
        console.log("  Username: admin");
        console.log("  Password: Admin@123");
        conn.end();
        process.exit(0);
      }
    });
  });
});
