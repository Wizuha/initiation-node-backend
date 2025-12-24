const express = require("express");

const router = express.Router();

const messageController = require("../controllers/messageController.js");

router.get("/", messageController.showHome);
router.post("/messages", messageController.createMessage);

module.exports = router;
