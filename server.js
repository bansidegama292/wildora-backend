

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Home Route
// app.get("/", (req, res) => {
//   res.send("Welcome to Wildora Backend!");
// });

// // API Routes
// const authRoutes = require("./routes/authRoutes");
// const bookingRoutes = require("./routes/bookingRoutes");
// const ticketRoutes = require("./routes/ticketRoutes");
// const allDataRoutes = require("./routes/allDataRoutes");
// const contactRoutes = require("./routes/contactRoutes");
// const adminRoutes = require("./routes/adminRoutes");

// // Route Connections
// app.use("/api/admin", adminRoutes);
// app.use("/api/data", allDataRoutes);
// app.use("/api/tickets", ticketRoutes);
// app.use("/api/contact", contactRoutes);
// app.use("/api/auth", authRoutes);
// app.use("/api/bookings", bookingRoutes);
// app.use("/uploads", express.static("uploads"));

// // MongoDB Connection
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB Connected Successfully");
//   })
//   .catch((err) => {
//     console.log("MongoDB Connection Error:", err.message);
//   });

// // Server
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Wildora Server Running on Port ${PORT}`);
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// Uploaded Images Display
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ================= HOME ROUTE =================
app.get("/", (req, res) => {
  res.send("Welcome to Wildora Backend!");
});

// ================= IMPORT API ROUTES =================
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const allDataRoutes = require("./routes/allDataRoutes");
const contactRoutes = require("./routes/contactRoutes");
const adminRoutes = require("./routes/adminRoutes");

// ================= ROUTE CONNECTIONS =================
app.use("/api/admin", adminRoutes);
app.use("/api/data", allDataRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/uploads", express.static("uploads"));
// ================= MONGODB CONNECTION =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
  });

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Wildora Server Running on Port ${PORT}`);
});
