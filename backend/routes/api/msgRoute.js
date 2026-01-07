const express = require('express');
const router = express.Router();
const sendWhatsappToAll = require("../../controller/msg/sendWhatsappAll");

router.post("/send-whatsapp-all", sendWhatsappToAll);

module.exports = router;
