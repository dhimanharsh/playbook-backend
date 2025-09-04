const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  sport: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  date: {
    type: Date,
    required: true,
  },

  time: {
    type: String,
    required: true,
  },

  matchType: {
    type: String,
    enum: ["morning", "afternoon", "evening", "night"],
    required: true,
  },

  entryFee: {
    type: Number,
    default: 0,
  },

  winningAmount: {
    type: Number,
    default: 0,
  },

  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  image: {
    type: [String],
  },
  status: {
    type: String,
    enum: ["open", "completed", "cancelled"],
    default: "open",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Match", matchSchema);
