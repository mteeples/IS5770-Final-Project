const express = require("express");
const cors = require("cors");
const gear = require("./GearAPI");
const swaggerUi = require("swagger-ui-express");
const swaggerJSDoc = require("swagger-jsdoc");
const path = require("path");

const router = express.Router();

router.use(express.json());
router.use(cors());

router.use("/gear", gear);

// Configure documentation site
const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Wasatch Gear Library",
      version: "1.0.0",
    },
  },
  apis: [path.join(__dirname, "GearAPI.js")],
});
router.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = router;
