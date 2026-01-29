const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

module.exports = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth) {
      console.log("Middleware: No auth header");
      return res.status(401).json({ message: "No token" });
    }

    const token = auth.split(" ")[1];
    if (!token) {
      console.log("Middleware: Token not found in header");
      return res.status(401).json({ message: "Invalid token format" });
    }

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    req.user = ticket.getPayload();
    console.log("Auth successful for user:", req.user.email);
    next();
  } catch (err) {
    console.error("Middleware Auth Error:", err.message);
    if (err.message.includes('Token used too late')) {
      return res.status(401).json({ message: "Token expired" });
    }
    res.status(401).json({ message: "Invalid token" });
  }
};
