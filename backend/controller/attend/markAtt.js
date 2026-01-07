const MarkAttModel = require('../../models/markAtt.model');
const { markAtte } = require('../../service/markAtte');

// Utility: convert "dd-mm-yy" or "dd-mm-yyyy" to ISO string
const convertDMYtoDate = (dmy) => {
  const [day, month, yearRaw] = dmy.split('-');
  const fullYear = yearRaw.length === 2 ? `20${yearRaw}` : yearRaw;

  // Ensure values are valid numbers
  if (!day || !month || !fullYear || isNaN(day) || isNaN(month) || isNaN(fullYear)) {
    return null;
  }

  // Construct ISO date string: "YYYY-MM-DDT00:00:00Z"
  const isoString = `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T00:00:00Z`;
  const dateObj = new Date(isoString);

  return isNaN(dateObj.getTime()) ? null : dateObj;
};

const markAtt = async (req, res) => {
  try {
    // ✅ Joi validation
    const result = await markAtte.validateAsync(req.body, { abortEarly: false });  

    const {
      subject,
      rollNumber,
      date, // "dd-mm-yy" or "dd-mm-yyyy"
      status,
      phoneNumber,
      otp,
    } = result;

    // ✅ Convert and validate date
    const dateObj = convertDMYtoDate(date);
    if (!dateObj) {
      return res.status(400).json({
        message: "❌ Invalid date format. Please use 'dd-mm-yyyy'.",
        success: false,
      });
    }

    // ✅ Save attendance record
    await MarkAttModel.create({
      subject,
      rollNumber,
      date: dateObj,
      status,
      phoneNumber,
      otp,
    });

    return res.status(200).json({
      message: " Your attendance has been marked successfully.",
      success: true,
    });

  } catch (error) { 

    // ✅ Handle Joi validation errors
    if (error.isJoi) {
      return res.status(400).json({
        message: error.details.map(d => d.message).join(", "), // collect all errors
        success: false,
      });
    }

    // ✅ Other errors
    return res.status(500).json({
      message: error.message || "Something went wrong",
      success: false,
    });
  }
};

module.exports = markAtt;
