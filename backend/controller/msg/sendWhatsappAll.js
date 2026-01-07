const twilio = require("twilio");

// ✅ Ensure environment variables are loaded
console.log("TWILIO SID:", process.env.TWILIO_ACCOUNT_SID);
console.log("TWILIO TOKEN:", process.env.TWILIO_AUTH_TOKEN);
console.log("TWILIO NUMBER:", process.env.TWILIO_WHATSAPP_NUMBER);

// Initialize client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendWhatsappToAll = async (req, res) => {
  try {
    const { students } = req.body;

    if (!students || students.length === 0) {
      return res.status(400).json({ message: "No students provided" });
    }

    let sentCount = 0;
    const failed = [];

    for (const student of students) {
      if (!student.phoneNumber || student.phoneNumber === "-") continue;

      const message = `
Hello ${student.name},

📘 Subject: ${student.subject}
📊 Lectures Attended: ${student.totalPresent}
📈 Attendance Percentage: ${student.percentage}

— College Administration
      `.trim();

      try {
        const result = await client.messages.create({
          from: process.env.TWILIO_WHATSAPP_NUMBER,
          to: `whatsapp:+91${student.phoneNumber}`,
          body: message,
        });
        console.log("Message sent successfully. SID:", result.sid);
        sentCount++;
      } catch (err) {
        console.error("Failed for student:", student.name, err.message);
        failed.push({ student: student.name, error: err.message });
      }
    }

    return res.status(200).json({
      message: `✅ Messages sent successfully to ${sentCount} students.`,
      failed,
    });
  } catch (error) {
    console.error("Twilio Error:", error);
    res.status(500).json({ message: "Failed to send WhatsApp messages" });
  }
};

module.exports = sendWhatsappToAll;
