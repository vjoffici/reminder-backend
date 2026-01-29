const webpush = require("./webPush");
const Subscription = require("../models/Subscription");

module.exports = async (email, title, body) => {
  const subs = await Subscription.find({ email });

  subs.forEach((s) => {
    webpush.sendNotification(
      s.subscription,
      JSON.stringify({ title, body })
    );
  });
};
