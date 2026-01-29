const nodemailer = require("nodemailer");

/* =========================
   CREATE TRANSPORTER
   (THIS IS THE PART YOU ASKED ABOUT)
========================= */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* =========================
   REUSABLE EMAIL FUNCTION
========================= */

const sendEmail = async (to, subject, text) => {
  await transporter.sendMail({
    from: `"Reminder App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  });
};

module.exports = sendEmail;
