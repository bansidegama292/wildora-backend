
// const express = require("express");
// const mongoose = require("mongoose");
// const router = express.Router();

// const Booking = require("../models/bookings");
// const User = require("../models/users");
// const Ticket = require("../models/tickets");

// // CREATE BOOKING
// router.post("/create", async (req, res) => {
//   try {
//     const {
//       userId,
//       bookingDate,
//       timeSlot,
//       ticketItems,
//       addOns,
//       guestInfo
//     } = req.body;

//     // Required field validation
//     if (
//       !userId ||
//       !bookingDate ||
//       !timeSlot ||
//       !Array.isArray(ticketItems) ||
//       ticketItems.length === 0 ||
//       !guestInfo?.fullName ||
//       !guestInfo?.email ||
//       !guestInfo?.mobile
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Please fill all required booking details"
//       });
//     }

//     // Validate User ID
//     if (!mongoose.Types.ObjectId.isValid(userId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid user ID"
//       });
//     }

//     // Validate Booking Date
//     const selectedDate = new Date(bookingDate);

//     if (Number.isNaN(selectedDate.getTime())) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid booking date"
//       });
//     }

//     // Check User
//     const user = await User.findById(userId);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found"
//       });
//     }

//     // Get Ticket Details from MongoDB
//     const savedTicketItems = [];

//     for (const item of ticketItems) {
//       if (
//         !mongoose.Types.ObjectId.isValid(item.ticketId) ||
//         !Number.isInteger(Number(item.quantity)) ||
//         Number(item.quantity) < 1
//       ) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid ticket selection or quantity"
//         });
//       }

//       const ticket = await Ticket.findOne({
//         _id: item.ticketId,
//         status: "Active"
//       });

//       if (!ticket) {
//         return res.status(404).json({
//           success: false,
//           message: "Selected ticket not found or inactive"
//         });
//       }

//       const quantity = Number(item.quantity);
//       const unitPrice = Number(ticket.price);

//       savedTicketItems.push({
//         ticketId: ticket._id,
//         category:
//           item.category ||
//           ticket.ageGroup ||
//           ticket.ticketName ||
//           ticket.userName,
//         quantity,
//         unitPrice,
//         subtotal: unitPrice * quantity
//       });
//     }

//     // Calculate Add-On Amount
//     const savedAddOns = (Array.isArray(addOns) ? addOns : [])
//       .filter((item) => Number(item.quantity) > 0)
//       .map((item) => {
//         const quantity = Number(item.quantity);
//         const unitPrice = Number(item.unitPrice);

//         if (
//           !item.name ||
//           !Number.isInteger(quantity) ||
//           quantity < 1 ||
//           !Number.isFinite(unitPrice) ||
//           unitPrice < 0
//         ) {
//           throw new Error("Invalid add-on details");
//         }

//         return {
//           name: item.name,
//           quantity,
//           unitPrice,
//           subtotal: quantity * unitPrice
//         };
//       });

//     // Calculate Total
//     const ticketTotal = savedTicketItems.reduce(
//       (sum, item) => sum + item.subtotal,
//       0
//     );

//     const addOnTotal = savedAddOns.reduce(
//       (sum, item) => sum + item.subtotal,
//       0
//     );

//     const subtotal = ticketTotal + addOnTotal;
//     const tax = 0;
//     const convenienceFee = 0;
//     const totalAmount = subtotal + tax + convenienceFee;

//     // Save Booking
//     const booking = new Booking({
//       userId,
//       bookingDate: selectedDate,
//       timeSlot,
//       ticketItems: savedTicketItems,
//       addOns: savedAddOns,
//       guestInfo: {
//         fullName: guestInfo.fullName,
//         email: guestInfo.email,
//         mobile: guestInfo.mobile
//       },
//       subtotal,
//       tax,
//       convenienceFee,
//       totalAmount
//     });

//     await booking.save();

//     return res.status(201).json({
//       success: true,
//       message: "Wildora ticket booking saved successfully!",
//       booking
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Booking Error",
//       error: error.message
//     });
//   }
// });

// // GET ALL BOOKINGS
// router.get("/all", async (req, res) => {
//   try {
//     const bookings = await Booking.find()
//       .populate("userId", "name email")
//       .populate("ticketItems.ticketId")
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       count: bookings.length,
//       bookings
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // GET BOOKING BY ID
// router.get("/:id", async (req, res) => {
//   try {
//     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid booking ID"
//       });
//     }

//     const booking = await Booking.findById(req.params.id)
//       .populate("userId", "name email")
//       .populate("ticketItems.ticketId");

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found"
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       booking
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// module.exports = router;


const express = require("express");
const mongoose = require("mongoose");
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
      totalAmount
    } = req.body;

    // Required field validation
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
        message: "Please fill all required booking details"
      });
    }

    // Validate Booking Date
    const selectedDate = new Date(bookingDate);
    if (Number.isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date"
      });
    }

    // ટિકિટ આઇટમ્સ સેવ કરો
    const savedTicketItems = [];
    let calculatedTotal = 0;

    for (const item of ticketItems) {
      const quantity = Number(item.quantity);
      const subtotal = Number(item.subtotal);

      if (quantity < 1 || subtotal < 0 || !item.category) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket selection"
        });
      }

      savedTicketItems.push({
        category: item.category,
        quantity,
        subtotal
      });

      calculatedTotal += subtotal;
    }

    // Save Booking
    const booking = new Booking({
      userId, // અહીં ડમી ID પણ ચાલશે
      bookingDate: selectedDate,
      timeSlot,
      ticketItems: savedTicketItems,
      guestInfo: {
        fullName: guestInfo.fullName,
        email: guestInfo.email,
        mobile: guestInfo.mobile
      },
      totalAmount: totalAmount || calculatedTotal
    });

    await booking.save();

    return res.status(201).json({
      success: true,
      message: "Wildora ticket booking saved successfully!",
      booking
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Booking Error",
      error: error.message
    });
  }
});

// GET ALL BOOKINGS
router.get("/all", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;