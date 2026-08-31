const jwt = require("jsonwebtoken");
require("dotenv").config();

const secret = process.env.jwtSecretKey;

// function setUser(id, user) {
//     userSessionId.set(id, user);
// }

function setUser(user) {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    secret,
    {
      expiresIn: "1d",
    },
  );
}

// function getUser(id) {
//     return userSessionId.get(id);
// }

function getUser(token) {
  if (!token) return null;
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    return null;
  }
}

function deleteUser(id) {
  userSessionId.delete(id);
}

module.exports = { setUser, getUser, deleteUser };
