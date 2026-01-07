const MarkAttModel = require('../../models/markAtt.model');

const getToday = async (req, res) => {
    try {
        const { subject, date } = req.query; 

        if (!subject || !date) {
            return res.status(400).json({
                message: "❗ Missing required query parameters: 'subject' and 'date'"
            });
        }

        const [day, month, year] = date.split("-");

        if (!day || !month || !year) {
            return res.status(400).json({
                message: "❌ Invalid date format. Expected format: DD-MM-YYYY"
            });
        }

        const startOfDay = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
        const endOfDay = new Date(Date.UTC(year, month - 1, day, 23, 59, 59, 999));

        const records = await MarkAttModel.find({
            subject: subject,
            date: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });

        const totalPresent = records.filter(r => r.status === "present").length;

        if (!records || records.length === 0) {
            return res.status(404).json({
                message: `😕 No attendance record found for subject '${subject}' or date '${date}'.`
            });
        }

        res.status(200).json({ record: records, totalPresent });

    } catch (error) {
        console.error('Error fetching attendance:', error);
        res.status(500).json({ message: 'Server error' }); 
    }
};

module.exports = getToday;
