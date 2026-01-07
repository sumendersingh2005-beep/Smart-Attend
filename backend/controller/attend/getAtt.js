const MarkAttModel = require('../../models/markAtt.model');
const LectureSessionModel = require('../../models/lectureSession.model');

const getAtt = async (req, res) => {
  try {
    const { subject, rollNumber } = req.query;

   const Subject = await MarkAttModel.find({ subject });
if (Subject.length === 0) {
  return res.status(404).json({
    message: `😕 No attendance record found for subject '${subject}'.`
  });
}

const RollNumber = await MarkAttModel.find({ rollNumber });
if (RollNumber.length === 0) {
  return res.status(404).json({
    message: `😕 No attendance record found for rollNumber '${rollNumber}'.`
  });
}

    // Get all attendance records for the student & subject
    const records = await MarkAttModel.find({ subject, rollNumber });

    // Total number of lecture sessions for this subject
    const totalSessions = await LectureSessionModel.countDocuments({ subject });

    // Count total "Present"
    const totalPresent = records.filter(r => r.status === "present").length;

    // Total absent is difference from sessions
    const totalAbsent = totalSessions - totalPresent;

    // Attendance percentage
    const percentage = totalSessions > 0
      ? ((totalPresent / totalSessions) * 100).toFixed(2)
      : "0.00";

    return res.status(200).json({
      record: records,
      totalSessions,
      totalPresent,
      totalAbsent,
      percentage: `${percentage}%`
    });

  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = getAtt;
