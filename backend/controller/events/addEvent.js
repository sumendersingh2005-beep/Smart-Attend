const AddEventModel = require('../../models/addEvent.model');
const { eventValidation } = require('../../service/eventValidation');
// Utility: convert "dd-mm-yy" or "dd-mm-yyyy" to ISO string
const convertDMYtoDate = (dmyy) => {
  const [day, month, yearRaw] = dmyy.split('-');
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

const addEvents = async (req, res, next) => {
  try {
    const result = await eventValidation.validateAsync(req.body); 

    const { name, date, time, location, description } = result;

   // Convert and validate date
    const dateObj = convertDMYtoDate(date);
    if (!dateObj) {
      return res.status(400).json({
        message: " Invalid date format. Please use 'dd-mm-yyyy'.",
        success: false,
      });
    }
    // Check if event with same name already exists
    const nameExist = await AddEventModel.findOne({ name: name });

    if (nameExist) {
      return res.status(400).json({
        message: `❗ Oops! Event '${nameExist.name}' is already registered.`,
        success: false,
      });
    }

    // Save event to DB
    await AddEventModel.create({
      name: name,
      date: dateObj,
      time: time,
      location: location,
      description: description,
    });

    return res.status(200).json({
      message: " Your event has been added successfully.",
      success: true,
    });

  } catch (error) {
    console.error(" Error adding event:", error.message);
    return res.status(500).json({
      message: error.message || "Internal Server Error",
      success: false,
    });
  }
};

module.exports = addEvents;
