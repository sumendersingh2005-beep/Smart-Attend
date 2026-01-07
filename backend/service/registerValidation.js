const Joi = require('joi');
const registerValidation = Joi.object({
    fullName: Joi.string().required(),
    email: Joi.string().email().required().messages({
        "string.email": "Please enter a valid email address having @gmail.com",
    }),
    course: Joi.string().required(),
    branch: Joi.string().required(),
    semester: Joi.string().required(),
    rollNumber: Joi.string().pattern(/^[0-9]+$/).length(11).required().messages({
    "string.pattern.base": "Roll Number must contain only digits (no alphabets allowed)",
    "string.length": "Roll Number must be exactly 11 digits long",
     }),
    phoneNumber: Joi.string()
  .pattern(/^[0-9]+$/) // only digits allowed
  .length(10)          // must be exactly 10 characters long
  .required()
  .messages({ 
    "string.pattern.base": "Phone Number must contain only digits",
    "string.length": "Phone Number must be exactly 10 digits long", 
  }),

    password: Joi.string().min(8).required(),
    confirmPassword: Joi.string().min(8).required(),
})
module.exports = { registerValidation };