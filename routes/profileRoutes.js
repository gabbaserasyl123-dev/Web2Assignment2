const express = require("express");
const router = express.Router();
const controller = require("../controllers/profileController");

router.get("/", controller.getAllProfiles);
router.get("/:id", controller.getProfileById);

module.exports = router;