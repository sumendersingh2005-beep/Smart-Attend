const GetEventModel = require('../../models/addEvent.model');

const getEvent = async (req, res) => {
  try {
    const records = await GetEventModel.find();

    if (!records || records.length === 0) {
      return res.status(404).json({
        success: false,
        message: "😕 No event records found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: records, // ✅ send the events array
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

module.exports = getEvent;
