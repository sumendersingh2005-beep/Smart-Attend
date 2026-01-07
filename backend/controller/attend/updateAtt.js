const dayjs = require("dayjs");
const MarkAttModel = require("../../models/markAtt.model");

const updateAtt = async (req, res) => {
  try {
    const { subject, rollNumber, date, status, phoneNumber } = req.body;

    if (!subject || !rollNumber || !date) {
      return res.status(400).json({
        message: "Subject, Roll Number, and Date are required",
      });
    }

    // ✅ Use strict mode to parse date safely
    const parsed = dayjs(date, "DD-MM-YYYY", true);
    if (!parsed.isValid()) {
      return res.status(400).json({
        message: "Invalid date format. Expected format: DD-MM-YYYY",
      });
    }

    const startOfDay = parsed.startOf("day").toDate();
    const endOfDay = parsed.endOf("day").toDate();

    const updatedRecord = await MarkAttModel.findOneAndUpdate(
      {
        subject,
        rollNumber,
        date: { $gte: startOfDay, $lte: endOfDay },
      },
      { ...(status && { status }), ...(phoneNumber && { phoneNumber }) },
      { new: true }
    );

    if (!updatedRecord) {
      return res.status(404).json({
        message: "No attendance record found to update.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance updated successfully.",
      data: updatedRecord,
    });
  } catch (error) {
    console.error("Error updating attendance:", error);
    res.status(500).json({
      success: false,
      message: "Error updating attendance.",
      error: error.message,
    });
  }
};

module.exports = updateAtt;
