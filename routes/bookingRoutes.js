
const express = require("express");
const router = express.Router();
const Booking = require("../models/bookings");

// CREATE BOOKING
router.post("/create", async (req, res) => {
  try {
    const {
      userId,
      bookingDate,
      timeSlot,
      ticketItems,
      guestInfo,
      totalAmount,
    } = req.body;

    // Validation
    if (
      !userId ||
      !bookingDate ||
      !timeSlot ||
      !Array.isArray(ticketItems) ||
      ticketItems.length === 0 ||
      !guestInfo?.fullName ||
      !guestInfo?.email ||
      !guestInfo?.mobile
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required booking details",
      });
    }

    const selectedDate = new Date(bookingDate);

    if (Number.isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date",
      });
    }

    const savedTicketItems = [];
    let calculatedTotal = 0;

    for (const item of ticketItems) {
      const quantity = Number(item.quantity);
      const subtotal = Number(item.subtotal);

      if (
        quantity < 1 ||
        subtotal < 0 ||
        !item.category ||
        !Number.isFinite(quantity) ||
        !Number.isFinite(subtotal)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket selection",
        });
      }

      savedTicketItems.push({
        category: item.category,
        quantity,
        subtotal,
      });

      calculatedTotal += subtotal;
    }

    const booking = new Booking({
      userId,
      bookingDate: selectedDate,
      timeSlot,
      ticketItems: savedTicketItems,
      guestInfo: {
        fullName: guestInfo.fullName,
        email: guestInfo.email,
        mobile: guestInfo.mobile,
      },
      totalAmount: totalAmount || calculatedTotal,
      bookingStatus: "Confirmed",
    });

    await booking.save();

    return res.status(201).json({
      success: true,
      message: "Booking saved successfully!",
      booking,
    });
  } catch (error) {
    console.error("BACKEND ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET ALL BOOKINGS
router.get("/all", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE BOOKING
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking deleted successfully!",
    });
  } catch (error) {
    console.error("DELETE BOOKING ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
