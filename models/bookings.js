
// const mongoose = require("mongoose");

// const bookingSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     bookingDate: {
//       type: Date,
//       required: true
//     },

//     timeSlot: {
//       type: String,
//       required: true
//     },

//     ticketItems: [
//       {
//         ticketId: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "Ticket",
//           required: true
//         },
//         category: String,
//         quantity: {
//           type: Number,
//           required: true,
//           min: 1
//         },
//         unitPrice: {
//           type: Number,
//           required: true,
//           min: 0
//         },
//         subtotal: {
//           type: Number,
//           required: true,
//           min: 0
//         }
//       }
//     ],

//     addOns: [
//       {
//         name: String,
//         quantity: {
//           type: Number,
//           default: 1,
//           min: 1
//         },
//         unitPrice: {
//           type: Number,
//           default: 0,
//           min: 0
//         },
//         subtotal: {
//           type: Number,
//           default: 0,
//           min: 0
//         }
//       }
//     ],

//     guestInfo: {
//       fullName: {
//         type: String,
//         required: true
//       },
//       email: {
//         type: String,
//         required: true
//       },
//       mobile: {
//         type: String,
//         required: true
//       }
//     },

//     subtotal: {
//       type: Number,
//       required: true,
//       min: 0
//     },

//     tax: {
//       type: Number,
//       default: 0,
//       min: 0
//     },

//     convenienceFee: {
//       type: Number,
//       default: 0,
//       min: 0
//     },

//     totalAmount: {
//       type: Number,
//       required: true,
//       min: 0
//     },

//     paymentStatus: {
//       type: String,
//       default: "Pending"
//     },

//     bookingStatus: {
//       type: String,
//       default: "Pending"
//     }
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Booking", bookingSchema);
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // 🔥 userId ને ObjectId ની જગ્યાએ String કરો, જેથી ડમી ID પણ ચાલે
    userId: {
      type: String, 
      required: true
    },

    bookingDate: {
      type: Date,
      required: true
    },

    timeSlot: {
      type: String,
      required: true
    },

    ticketItems: [
      {
        category: {
          type: String,
          required: true
        },
        quantity: {
          type: Number,
          required: true,
          min: 1
        },
        subtotal: {
          type: Number,
          required: true,
          min: 0
        }
      }
    ],

    guestInfo: {
      fullName: {
        type: String,
        required: true
      },
      email: {
        type: String,
        required: true
      },
      mobile: {
        type: String,
        required: true
      }
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },

    paymentStatus: {
      type: String,
      default: "Pending"
    },

    bookingStatus: {
      type: String,
      default: "Confirmed" // ડિફોલ્ટ Confirmed કરી દો
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);