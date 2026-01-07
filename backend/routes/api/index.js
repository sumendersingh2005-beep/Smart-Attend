const router = require('express').Router();
const AuthRoutes = require('./AuthRoutes')
const AttendRoutes = require('./attendRoute')
const EventRoutes = require('./EventRoute')
const Delete = require('./deleteRoute')
const Otps = require('./otpRoute')
const MsgRoutes = require('./msgRoute')

router.use('/msg',MsgRoutes);
router.use('/auth',AuthRoutes);
router.use('/attendence',AttendRoutes)
router.use('/events',EventRoutes)
router.use('/otp',Otps)
router.use('/delete',Delete)
module.exports = router;