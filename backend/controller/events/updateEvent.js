const dayjs = require("dayjs");
const UpdateEventModel = require("../../models/addEvent.model");

const updateEvent = async (req, res) => {
  try {
    const { name, date, time, location, description } = req.body;

    // 1️⃣ Validate required fields
    if (!name) return res.status(400).json({ message: "Event name is required" });
    if (!date) return res.status(400).json({ message: "Date is required" });
    if (!location) return res.status(400).json({ message: "Location is required" });
    if (!description) return res.status(400).json({ message: "Description is required" });

    // 2️⃣ Parse date (accept both DD-MM-YYYY and ISO formats)
    let parsedDate = null;

    if (typeof date === "string") {
      parsedDate = dayjs(date, "DD-MM-YYYY", true); // strict first
    }

    if (!parsedDate || !parsedDate.isValid()) {
      parsedDate = dayjs(date); // fallback: ISO or JS Date
    }

    if (!parsedDate.isValid()) {
      return res.status(400).json({
        message: "Invalid date format. Expected format: DD-MM-YYYY or valid ISO date",
      });
    }

    const dateObj = parsedDate.toDate();

    // 3️⃣ Find and update the event by name
    const updatedEvent = await UpdateEventModel.findOneAndUpdate(
      { name },
      { name, date: dateObj, time, location, description },
      { new: true } // return updated document
    );

    if (!updatedEvent) {
      return res.status(404).json({
        success: false,
        message: `No event found with the name '${name}'.`,
      });
    }

    // 4️⃣ Success Response
    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: updatedEvent,
    });

  } catch (error) {
    console.error("Error updating event:", error);
    res.status(500).json({
      success: false,
      message: "Error updating event",
      error: error.message,
    });
  }
};

module.exports = updateEvent;
