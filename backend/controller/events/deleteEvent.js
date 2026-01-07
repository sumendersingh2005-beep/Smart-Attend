const EventModel = require('../../models/addEvent.model');

const deleteEvent = async (req, res) => {
    try {
        const {name}  = (req.query);
        console.log(name)
        const user = await EventModel.findOneAndDelete({name});

        if (!user) {
            return res.status(404).json({
                message: `😕 We couldn't find an Event with name: ${name}`
            });
        } 

        return res.status(200).json({
            message: `Event ' ${name} ' deleted successfully.`
        });

    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Unable to delete data' });
    }
};

module.exports = deleteEvent;
