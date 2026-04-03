const crypto = require("crypto");

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme";

function generateToken() {
  return crypto
    .createHmac("sha256", "whereis-app")
    .update(ADMIN_PASSWORD)
    .digest("hex");
}

function verifyAuth(req) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return false;
  return auth.slice(7) === generateToken();
}

function checkPassword(password) {
  return password === ADMIN_PASSWORD;
}

module.exports = { generateToken, verifyAuth, checkPassword };
