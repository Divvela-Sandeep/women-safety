const express = require("express");
const errorHandler = require("./middlewares/errorHandler");
const connectDB = require("./database/db"); // only once
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const incRoutes = require("./routes/incidentRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");
const chatRoutes = require('./routes/chatRoutes');
require("dotenv").config(); // load .env variables

const app = express();
const port = process.env.PORT || " 5000s";

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/incidents", incRoutes);
app.use("/api/v1/emergency", emergencyRoutes);
app.use('/api/v1/chats', chatRoutes);

// Error handler
app.use(errorHandler);

// Start server and connect to MongoDB
const start = async () => {
  try {
    // Debug log to check if MONGO_URI is loaded
    console.log("Connecting to MongoDB at:", process.env.MONGO_URI);

    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
      console.log(`MongoDB Connected!!!`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1); // Exit process if DB connection fails
  }
};

start();
