const { model, Schema } = require('mongoose');
const bcrypt = require('bcryptjs');

const RegisterSchema = new Schema({
  fullName: { type: String },
  email: { type: String, required: true, unique: true },
  course: { type: String, required: true },
  branch: { type: String, required: true },
  semester: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

// Hash password before saving
RegisterSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = model("students-record", RegisterSchema, "students-record");
