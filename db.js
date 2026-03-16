const mysql = require("mysql");

const db = mysql.createConnection({
    host: "localhost",  // or "127.0.0.1"
    user: "root",
    password: "root",   // Enter your MySQL password
    database: "collegeDB",
    port: 1462          // <-- Change this to your MySQL port
});

db.connect((err) => {
    if (err) {
        console.error("❌ MySQL Connection Failed:", err);
        return;
    }
    console.log("✅ MySQL Connected...");
});

module.exports = db;
