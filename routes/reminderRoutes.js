const express = require("express");
const router = express.Router();
const Reminder = require("../models/Reminder");
const googleAuth = require("../middleware/googleAuth");

// ADD REMINDER
router.post("/add", googleAuth, async (req, res) => {
  try {
    console.log("POST /add body:", req.body);
    const { title, description, remindAt } = req.body;

    const reminder = new Reminder({
      title,
      description,
      remindAt: new Date(remindAt),
      email: req.user.email,
    });

    await reminder.save();
    res.json(reminder);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error" });
  }
});

// GET REMINDERS
router.get("/all", googleAuth, async (req, res) => {
  const reminders = await Reminder.find({ email: req.user.email });
  res.json(reminders);
});

// DELETE REMINDER
router.delete("/delete/:id", async (req, res) => {
  await Reminder.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
