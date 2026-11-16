
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Wildora Backend!");
});

// API Routes
// API Routes
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const allDataRoutes = require("./routes/allDataRoutes");
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/data", allDataRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/contact", contactRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) =>
    console.log("MongoDB Connection Error:", err.message)
  );

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Wildora Server Running on Port ${PORT}`);
});
