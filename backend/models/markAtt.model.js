const { required } = require('joi');
const { model, Schema } = require('mongoose');
const MarkAttSchema = new Schema({
    subject: {
        type: String,
    },
    rollNumber: {
        type: String,
        required: true, 
    },
    date:{
        type:Date,
        required:true,
    },
    status: {
        type: String, 
        required: true,
    },
    
    phoneNumber: {
        type: String,
        required: true, 
    },
    otp: {
        type: String,
        required: true, 
    },
    
})
module.exports = model("Att-Marked",MarkAttSchema,"Att-Marked");