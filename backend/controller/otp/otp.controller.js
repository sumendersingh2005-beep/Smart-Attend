const OtpModel = require('../../models/otp.model');
const LectureSessionModel = require('../../models/lectureSession.model');
const dayjs = require('dayjs'); // install if not already

// ✅ Generate OTP and record session
const generateOtp = async (req, res) => {
  try {
    const { subject } = req.body;
    if (!subject) {
      return res.status(400).json({ message: "Subject is required" });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const now = new Date();

    // Save OTP
    await OtpModel.create({ otp, subject, createdAt: now });

    // Save lecture session
    await LectureSessionModel.create({
      subject,
      date: dayjs(now).format('DD-MM-YYYY'),
      otp
    });
 
    return res.status(200).json({
      otp,
      message: `OTP generated successfully for ${subject}`,
      success: true
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", success: false });
  }
};

// ✅ Verify OTP (valid only for 15 seconds)
const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;
    if (!otp) return res.status(400).json({ message: "OTP is required" });

    const record = await OtpModel.findOne({ otp });
    if (!record) return res.status(400).json({ message: "Invalid OTP" });

    const now = new Date();
    const timeDiffSec = (now - new Date(record.createdAt)) / 1000;

    if (timeDiffSec > 15) {
      await OtpModel.deleteOne({ _id: record._id }); // Cleanup
      return res.status(400).json({ message: "OTP expired" });
    }

    await OtpModel.deleteOne({ _id: record._id }); // One-time use
    return res.status(200).json({ message: "OTP verified", success: true });

  } catch (err) {
    return res.status(500).json({ message: "Server error", success: false });
  }
};

module.exports = {
  generateOtp,
  verifyOtp
};
