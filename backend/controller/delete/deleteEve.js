const AttModel = require('../../models/markAtt.model');

const deleteUser = async (req, res) => {
    try {
        const {rollNumber}  = (req.query);
        console.log(rollNumber)
        const user = await AttModel.findOneAndDelete({ rollNumber });

        if (!user) {
            return res.status(404).json({
                message: `😕 We couldn't find an account with RollNumber: ${rollNumber}`
            });
        }

        await AttModel.deleteOne({ rollNumber });

        return res.status(200).json({
            message: `✅ User with RollNumber '${rollNumber}' deleted successfully.`
        });

    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: '❌ Unable to delete data' });
    }
};

module.exports = deleteUser;
