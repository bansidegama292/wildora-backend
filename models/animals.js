const mongoose = require("mongoose");

const animalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    habitat: { type: String },
    food: { type: String },
    status: { type: String, default: "Active" }
}, { timestamps: true });

const Animal = mongoose.model("Animal", animalSchema);

module.exports = Animal; 