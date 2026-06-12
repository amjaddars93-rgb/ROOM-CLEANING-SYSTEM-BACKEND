const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");

const roomCleaningRoute = require("./route/roomCleaningRoute");

const bodyparser=require("body-parser")


const app = express();

// Middleware
app.use(express.json());
app.use(bodyparser.json())
// app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://engrsoftware2_db_user:BzKOVccR6kOfewUa@cluster0.vyxctdf.mongodb.net/?appName=Cluster0"
  )
  .then(() => {
    console.log("MongoDB successfully connected");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

// Test Route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// User Routes
app.use("/user", roomCleaningRoute);

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});