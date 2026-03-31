const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import database connection
const db = require("./db");

// Import routes
const childrenRoutes = require("./routes/children");
const rehabRoutes = require("./routes/rehabilitation");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/children", childrenRoutes);
app.use("/api/rehabilitation", rehabRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("HopeBridge API is running...");
});

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});