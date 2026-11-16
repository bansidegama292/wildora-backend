
const express = require("express");
const router = express.Router();
const Ticket = require("../models/tickets");

// ADD TICKET
router.post("/add", async (req, res) => {
  try {
    const ticket = new Ticket(req.body);

    await ticket.save();

    res.status(201).json({
      success: true,
      message: "Ticket Added Successfully",
      ticket
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET ALL TICKETS
router.get("/all", async (req, res) => {
  try {
    const tickets = await Ticket.find({ status: "Active" });

    res.status(200).json({
      message: "Tickets fetched successfully",
      tickets
    });
  } catch (error) {
    res.status(500).json({
      message: "Ticket Fetch Error",
      error: error.message
    });
  }
});

module.exports = router;
