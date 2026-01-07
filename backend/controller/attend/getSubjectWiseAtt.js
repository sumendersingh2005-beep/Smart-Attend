const MarkAttModel = require('../../models/markAtt.model');
const LectureSessionModel = require('../../models/lectureSession.model');
const RegisterModel = require('../../models/register.model');

const getSubjectWiseAtt = async (req, res) => {
  try {
    const { subject } = req.query;

    if (!subject) {
      return res.status(400).json({ message: "⚠ Subject is required" });
    }

    const subjectRecords = await MarkAttModel.find({ subject });

    if (subjectRecords.length === 0) {
      return res.status(404).json({ message: `😕 No attendance records found for subject '${subject}'.` });
    }

    const totalSessions = await LectureSessionModel.countDocuments({ subject });

    const studentWise = {};
    subjectRecords.forEach((record) => {
      const { rollNumber, status, phoneNumber } = record;

      if (!studentWise[rollNumber]) {
        studentWise[rollNumber] = {
          rollNumber,
          subject,
          phoneNumber, // ✅
          totalPresent: 0,
        };
      }

      if (status === "present") {
        studentWise[rollNumber].totalPresent += 1;
      }
    });

    const rollNumbers = Object.keys(studentWise);
    const registeredStudents = await RegisterModel.find(
      { rollNumber: { $in: rollNumbers } },
      { rollNumber: 1, fullName: 1 }
    );

    const rollToName = {};
    registeredStudents.forEach((student) => {
      rollToName[student.rollNumber] = student.fullName;
    });

    const students = Object.values(studentWise).map((student) => {
      const totalPresent = student.totalPresent;
      const percentage =
        totalSessions > 0
          ? ((totalPresent / totalSessions) * 100).toFixed(2)
          : "0.00";

      return {
        name: rollToName[student.rollNumber] || "-",
        subject: student.subject,
        rollNumber: student.rollNumber,
        phoneNumber: student.phoneNumber || "-", // ✅
        totalPresent: `${totalPresent} / ${totalSessions}`,
        percentage: `${percentage}%`,
      };
    });

    return res.status(200).json({
      subject,
      totalSessions,
      students,
    });
  } catch (error) {
    console.error("Error fetching subject-wise attendance:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = getSubjectWiseAtt;
