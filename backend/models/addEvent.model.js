const { required } = require('joi');
const { model, Schema } = require('mongoose');
const AddEventSchema = new Schema({ 
    name: {
        type: String,
        required: true, 
        unique: true,
    }, 
    date: { 
        type:Date,
        required: true, 
    }, 
    time:{
        type:String,
        required:true,
    },
    location: {
        type: String,
        required: true, 
    }, 
    description: {
        type: String,
        required: true,
        unique: true,
    }, 
})
module.exports = model("events",AddEventSchema,"events"); 