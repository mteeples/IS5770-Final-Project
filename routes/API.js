const express = require("express");
const cors = require("cors");
const gear = require("./GearAPI");

const router = express.Router();

router.use(express.json());
router.use(cors());

router.use("/gear", gear);

module.exports = router;
