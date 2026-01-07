const { model, Schema } = require('mongoose');
const bcrypt = require('bcryptjs');

const TRegisterSchema = new Schema({
  fullName: { type: String },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true }); 
TRegisterSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = model("Teacher-record", TRegisterSchema, "Teacher-record");
