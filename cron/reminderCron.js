const cron = require("node-cron");
const Reminder = require("../models/Reminder");
const sendEmail = require("../utils/sendEmail");

// Runs every minute
cron.schedule("* * * * *", async () => {
  try {
    const now = new Date();

    const reminders = await Reminder.find({
      remindAt: { $lte: now },
      isCompleted: false
    });

    for (let reminder of reminders) {
      await sendEmail(
        reminder.email,
        "⏰ Reminder Alert",
        `Reminder: ${reminder.title}`
      );

      reminder.isCompleted = true;
      await reminder.save();
    }
  } catch (error) {
    console.error("Cron error:", error);
  }
});
