// const mongoose = require("mongoose");

// const animalSchema = new mongoose.Schema({
//     name: { type: String, required: true },
//     category: { type: String, required: true },
//     description: { type: String },
//     image: { type: String },
//     habitat: { type: String },
//     food: { type: String },
//     status: { type: String, default: "Active" }
// }, { timestamps: true });

// const Animal = mongoose.model("Animal", animalSchema);

// module.exports = Animal; 
const mongoose = require("mongoose");

const animalSchema = new mongoose.Schema(
  {
    animalName: {
      type: String,
      required: true,
      trim: true
    },

    scientificName: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    habitat: {
      type: String,
      required: true
    },

    food: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Animal", animalSchema);