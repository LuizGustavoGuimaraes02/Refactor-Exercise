const jwt = require("jsonwebtoken");
const asyncHandler = require("../middleware/asyncHandler");

exports.createToken = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (username !== "admin" || password !== "1234") {
    return res.status(401).json({
      status: "error",
      message: "Invalid username or password",
    });
  }

  const token = jwt.sign(
    {
      username: username,
      role: "admin",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );

  res.status(200).json({
    status: "success",
    token: token,
  });
});