const Joi = require('joi');
const markAtte = Joi.object({
    subject:Joi.string().required(), 
    rollNumber: Joi.string().pattern(/^[0-9]+$/).length(11).required().messages({
        "string.pattern.base": "Roll Number must contain only digits (no alphabets allowed)",
        "string.length": "Roll Number must be exactly 11 digits long",
         }),  
    date:Joi.required(),
    status:Joi.string().required(),  
    phoneNumber: Joi.string()
      .pattern(/^[0-9]+$/) // only digits allowed
      .length(10)          // must be exactly 10 characters long
      .required()
      .messages({ 
        "string.pattern.base": "Phone Number must contain only digits",
        "string.length": "Phone Number must be exactly 10 digits long", 
      }),
    otp:Joi.string().min(4).required(),
})
module.exports={markAtte}; 