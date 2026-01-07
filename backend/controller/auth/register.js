const register = async (req, res, next) => {
  try {
    const registerModel = require('../../models/register.model');
    const { registerValidation } = require('../../service/registerValidation');

    // Joi validation
    const result = await registerValidation.validateAsync(req.body); 

    const {
      fullName,
      email,
      course,
      branch,
      semester,
      rollNumber,
      phoneNumber,
      password,
      confirmPassword,
    } = result;

    // 🔹 check if email already exists
    const emailExist = await registerModel.findOne({ email: email });
    if (emailExist) {
      return res.status(400).json({
        message: `❗ Oops! ${emailExist.email} is already registered.`,
        success: false,
      });
    }

    // 🔹 check if roll number already exists
    const rollExist = await registerModel.findOne({ rollNumber: rollNumber });
    if (rollExist) {
      return res.status(400).json({
        message: `⚠️ Oops! Roll Number ${rollExist.rollNumber} is already registered.`,
        success: false,
      });
    }

    // 🔹 check if phone already exists
    const phoneExist = await registerModel.findOne({ phoneNumber: phoneNumber });
    if (phoneExist) {
      return res.status(400).json({
        message: `📞 Oops! Phone Number ${phoneExist.phoneNumber} is already in use.`,
        success: false,
      });
    }

    // 🔹 save new user
    const saveRegister = await registerModel.create({
      fullName,
      email,
      course,
      branch,
      semester,
      rollNumber,
      phoneNumber,
      password,
      confirmPassword,
    });

    return res.status(200).json({
      message: " You are registered successfully!",
      success: true,
    });
  } catch (error) {
    // Catch Joi validation errors
    if (error.isJoi) {
      return res.status(400).json({
        message: error.details[0].message, // Joi validation error
        success: false,
      });
    }

    // Any other error
    console.error("Register error:", error.message);
    return res.status(500).json({
      message: "⚠️ Something went wrong on server.",
      success: false,
    });
  }
};

module.exports = register;
