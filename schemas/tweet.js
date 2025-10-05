const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const tweet = new Schema({
  description: {
    type: String,
    trim: true,
    required: [true, '"description" is required'],
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: [true, '"user" is required'],
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
    index: -1,
  },
  updatedAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

module.exports = { tweet };
