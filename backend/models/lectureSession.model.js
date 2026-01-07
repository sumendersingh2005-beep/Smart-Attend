const { model, Schema } = require('mongoose');

const LectureSessionSchema = new Schema({
  subject: { type: String, required: true },
  date: { type: String, required: true }, 
  createdAt: { type: Date, default: Date.now },
  otp: { type: String, required: true }
});

module.exports = model("LectureSession", LectureSessionSchema);
