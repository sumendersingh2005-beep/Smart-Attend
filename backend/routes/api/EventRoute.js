const router = require('express').Router();
const addEvent = require('../../controller/events/addEvent');
const getEvent = require('../../controller/events/getEvent');
const updateEvent = require('../../controller/events/updateEvent');
const deleteEvent = require('../../controller/events/deleteEvent');
router.post('/addE',addEvent)
router.put('/updateE',updateEvent)
router.delete('/deleteE',deleteEvent)
router.get('/getE',getEvent)
module.exports = router;