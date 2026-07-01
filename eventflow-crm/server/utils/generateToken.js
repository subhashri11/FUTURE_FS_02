const jwt = require('jsonwebtoken');

// Signs a JWT for a given admin id. Expiry is configurable via env so it's
// easy to tighten or loosen session length without touching code.
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

module.exports = generateToken;
