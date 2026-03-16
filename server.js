const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
const bcrypt = require("bcryptjs"); // Changed to bcryptjs for better compatibility

const app = express();
app.use(cors());
app.use(express.json());

// 📌 Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "collegeDB",
  port: 1462, // Change this if needed
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Failed:", err);
    return;
  }
  console.log("✅ MySQL Connected...");
});

// 📌 Sign Up Route (Register User)
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email.toLowerCase(), hashedPassword], (err, result) => {
      if (err) {
        console.error("❌ Error inserting user:", err);
        return res.status(500).json({ success: false, message: "Email already exists or database error" });
      }
      res.json({ success: true, message: "User registered successfully" });
    });
  } catch (error) {
    console.error("❌ Hashing error:", error);
    res.status(500).json({ success: false, message: "Error processing request" });
  }
});

// 📌 Sign In Route (User Authentication)
app.post("/signin", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required" });
  }

  const sql = "SELECT * FROM users WHERE LOWER(email) = LOWER(?)";
  
  db.query(sql, [email], async (err, result) => {
    if (err) {
      console.error("❌ Database error:", err);
      return res.status(500).json({ success: false, message: "Internal server error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const user = result[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    res.json({ success: true, message: "Login successful" });
  });
});

// 📌 Get Users Route
app.get("/users", (req, res) => {
  const sql = "SELECT id, name, email FROM users";
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Database error:", err);
      return res.status(500).json({ success: false, message: "Database error" });
    }

    res.json(results);
  });
});

// 🚀 Start Server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
