const jwt = require("jsonwebtoken");
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY; // ⚠️ nên đặt trong .env

function generateToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name },
    SECRET_KEY,
    { expiresIn: "1h" }
  );
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    return null;
  }
}

module.exports = { generateToken, verifyToken };
