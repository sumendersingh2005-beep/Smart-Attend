const registerModel = require('../../models/register.model');

const getUser = async (req, res) => {
    try {
        const user = await registerModel.findOne({ email: req.query.email });

        if (!user) {
            return res.status(404).json({message : `😕 We couldn't find an account with email: ${req.query.email}` });
        }

        res.status(200).json({
            fullName: user.fullName,
            email: user.email,
            course:user.course,
            branch:user.branch,
            semester:user.semester,
            rollNumber: user.rollNumber,
            phoneNumber:user.phoneNumber
        });
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = getUser;
