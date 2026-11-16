const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    ticketName: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    description: String,
    ageGroup: String,
    validity: String,
    status: { type: String, default: "Active" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);