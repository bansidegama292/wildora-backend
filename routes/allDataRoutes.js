const express = require("express");
const router = express.Router();

// Badha models import karo
const User = require("../models/users");
const Ticket = require("../models/tickets");
const Booking = require("../models/bookings");
const Animal = require("../models/animals");
const Contact = require("../models/contacts");
const Admin = require("../models/admins");

// 1. USERS
router.get("/users", async (req, res) => {
  try {
    const data = await User.find().select("-password");
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// 2. TICKETS
router.get("/tickets", async (req, res) => {
  try {
    const data = await Ticket.find();
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// 3. BOOKINGS
router.get("/bookings", async (req, res) => {
  try {
    const data = await Booking.find();
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// 4. ANIMALS
router.get("/animals", async (req, res) => {
  try {
    const data = await Animal.find();
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// 5. CONTACTS
router.get("/contacts", async (req, res) => {
  try {
    const data = await Contact.find();
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// 6. ADMINS
router.get("/admins", async (req, res) => {
  try {
    const data = await Admin.find().select("-password");
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

module.exports = router;