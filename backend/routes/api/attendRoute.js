const router = require('express').Router();
const GetAtt = require('../../controller/attend/getAtt');
const GetAttToday = require('../../controller/attend/getToday');
const MarkAtt = require('../../controller/attend/markAtt');
const UpdateAtt = require('../../controller/attend/updateAtt'); 
const GetList = require('../../controller/attend/getSubjectWiseAtt');
router.get('/getList',GetList)
router.get('/getAtt',GetAtt)
router.get('/getAttToday',GetAttToday)
router.post('/markAtt',MarkAtt)
router.put('/updateAtt',UpdateAtt) 
module.exports = router;