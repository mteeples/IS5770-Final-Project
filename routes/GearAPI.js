const express = require("express");
const {
  createGear,
  readGear,
  updateGear,
  deleteGear,
} = require("../controllers/GearAPI");

const router = express.Router();

router.post("/", createGear);
router.get("/", readGear);
router.put("/:id", updateGear);
router.delete("/:id", deleteGear);

module.exports = router;
