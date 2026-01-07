const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const signupModel = require("../../models/register.model");
const { loginValidation } = require("../../service/loginValidation");

const login = async (req, res) => {
  try {
    // 1. Validate input
    const result = await loginValidation.validateAsync(req.body);
    const { email, password } = result;

    // 2. Find user by email
    const user = await signupModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: `😕 No account found with email: ${email}`,
        success: false,
      });
    }

    // 3. Compare password (use bcrypt if stored hashed)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: `🔐 The password you entered doesn't match our records.`,
        success: false,
      });
    }

    // 4. Generate JWT Token
    const token = jwt.sign(
      { id: user._id, email: user.email, }, // payload
      process.env.JWT_SECRET || "yourSecretKey", // secret key
      { expiresIn: "1h" } // token expiry
    );

    // 5. Send response
    return res.status(200).json({
      message: " Login successful!",
      success: true,
      token, // send token to client
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });

  } catch (error) {
    if (error.isJoi) {
      return res.status(400).json({
        message: error.details[0].message,
        success: false,
      });
    }
    return res.status(500).json({
      message: "⚠️ Server error",
      success: false,
    });
  }
};

module.exports = login;
