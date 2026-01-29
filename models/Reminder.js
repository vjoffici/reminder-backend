const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  remindAt: { type: Date, required: true },
  email: { type: String, required: true },
  isCompleted: { type: Boolean, default: false },
});

module.exports = mongoose.model("Reminder", reminderSchema);
