const cron = require("node-cron");
const Reminder = require("../models/Reminder");

// Runs every minute
cron.schedule("* * * * *", async () => {
  try {
    const now = new Date();

    const dueReminders = await Reminder.find({
      remindAt: { $lte: now },
      isCompleted: false
    });

    for (let reminder of dueReminders) {
      console.log("⏰ REMINDER:", reminder.title);

      // mark as completed
      reminder.isCompleted = true;
      await reminder.save();
    }
  } catch (err) {
    console.error("Scheduler error:", err.message);
  }
});
