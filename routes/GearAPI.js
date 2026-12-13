const express = require("express");
const {
  createGear,
  readGear,
  updateGear,
  deleteGear,
} = require("../controllers/GearAPI");

const router = express.Router();

/**
 * @swagger
 * /api/gear:
 *   post:
 *     description: Create a new piece of gear
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               condition:
 *                 type: string
 *               dailyFee:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.post("/", createGear);

/**
 * @swagger
 * /api/gear:
 *   get:
 *     description: Get all gear
 *     responses:
 *       200:
 *         description: Success
 *       400:
 *         description: Bad request
 */
router.get("/", readGear);

/**
 * @swagger
 * /api/gear/{id}:
 *   put:
 *     description: Update a piece of gear
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               condition:
 *                 type: string
 *               dailyFee:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 *       400:
 *         description: Bad request
 *       404:
 *         description: Gear not found
 */
router.put("/:id", updateGear);

/**
 * @swagger
 * /api/gear/{id}:
 *   delete:
 *     description: Delete a piece of gear
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Gear not found
 */
router.delete("/:id", deleteGear);

module.exports = router;
