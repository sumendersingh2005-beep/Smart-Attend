const { model, Schema } = require('mongoose');
const LoginSchema = new Schema({ 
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
module.exports = model("login-users",LoginSchema,"login-users");