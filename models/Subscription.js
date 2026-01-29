const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
  email: String,
  subscription: Object,
});

module.exports = mongoose.model("Subscription", subscriptionSchema);
