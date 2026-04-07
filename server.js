const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 3000;
const SECRET_KEY = "your_secret_key";

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Dummy user (for login)
const USER = {
    username: "Amar",
    password: "123456789"
};

// 🔐 JWT Middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Invalid token" });
        }

        req.user = user;
        next();
    });
}

// 🔑 Login Route
app.post("/login", (req, res) => {
    const { Username_input, Password_input } = req.body;

    if (Username_input != "Amar") {
        return res.status(401).json({ message: "Incorrect username" });
    }

    if (Password_input != "123456789") {
        return res.status(401).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
        { username: Username_input },
        SECRET_KEY,
        { expiresIn: "1h" }
    );

    res.json({
        message: "Login successful",
        token: token
    });
});

// Import routes
const employeeRoutes = require("./employeeRoutes");

// Protect routes
app.use("/employees", authenticateToken, employeeRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});