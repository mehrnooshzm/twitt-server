const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const user = new Schema({
  password: {
    type: String,
    required: [true, '"password" is required'],
    minlength: [6, '"password" must be at least 6 characters'],
  },
  username: {
    type: String,
    trim: true,
    required: [true, '"username" is required'],
  },

  firstName: {
    type: String,
    trim: true,
  },
  lastName: {
    type: String,
    trim: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  email: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please enter a valid email",
    ],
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

module.exports = { user };
