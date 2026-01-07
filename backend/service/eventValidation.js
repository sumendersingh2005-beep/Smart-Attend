const Joi = require('joi');
const eventValidation = Joi.object({
    name:Joi.string().required(),   
    date:Joi.required(),
    time:Joi.required(),
    location:Joi.string().required(),
    description:Joi.string().min(30).required(),
})
module.exports={eventValidation};