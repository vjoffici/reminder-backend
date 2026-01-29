const express = require("express");
const router = express.Router();
const Subscription = require("../models/Subscription");
const googleAuth = require("../middleware/googleAuth");

router.post("/", googleAuth, async (req, res) => {
  await Subscription.create({
    email: req.user.email,
    subscription: req.body,
  });

  res.json({ success: true });
});

module.exports = router;
