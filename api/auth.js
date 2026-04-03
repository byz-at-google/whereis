const { checkPassword, generateToken } = require("./_lib/auth");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { password } = req.body;
  if (!checkPassword(password)) {
    return res.status(401).json({ error: "Wrong password" });
  }

  res.json({ token: generateToken() });
};
