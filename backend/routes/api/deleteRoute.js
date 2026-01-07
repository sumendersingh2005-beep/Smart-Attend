const express = require('express');
const router = express.Router();
const deleteUser = require('../../controller/delete/deleteEve');

router.delete('/delUser', deleteUser); 

module.exports = router;
