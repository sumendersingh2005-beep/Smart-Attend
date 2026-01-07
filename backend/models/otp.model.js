const { model, Schema } = require('mongoose');

const OtpSchema = new Schema({
  otp: { type: String, required: true },
  subject: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = model("Otp", OtpSchema);
