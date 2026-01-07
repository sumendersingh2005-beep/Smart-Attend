const { model, Schema } = require('mongoose');
const LoginTeacherSchema = new Schema({ 
    email: {
        type: String,
        required: true, 
        unique: true,
    }, 
    password: {
        type: String,
        required: true,
        unique: true,
    }, 
})
module.exports = model("login-teacher",LoginTeacherSchema,"login-teacher");
