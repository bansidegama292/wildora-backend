
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Ticket = require("../models/tickets");

// ADD TICKET
router.post("/add", async (req, res) => {
  try {
    const {
      ticketName,
      price,
      description,
      ageGroup,
      validity,
      status,
    } = req.body;

    if (
      !ticketName ||
      price === undefined ||
      !description ||
      !ageGroup
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const ticket = new Ticket({
      ticketName,
      price: Number(price),
      description,
      ageGroup,
      validity: validity || "One Day",
      status: status || "Active",
    });

    await ticket.save();

    res.status(201).json({
      success: true,
      message: "Ticket Added Successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET ALL TICKETS
router.get("/all", async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// UPDATE TICKET
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      id,
      {
        ...req.body,
        price: Number(req.body.price),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket Updated Successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE TICKET
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    const deletedTicket = await Ticket.findByIdAndDelete(id);

    if (!deletedTicket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found in database",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket Deleted Successfully",
    });
  } catch (error) {
    console.log("DELETE TICKET ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
