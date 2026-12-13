const GearModel = require("../models/Gear");
const CheckoutModel = require("../models/Checkout");

// Copied from the Gear controller, but changes the error handling to send json
const findGear = async (req, res) => {
  const id = Number(req.params.id);
  const gear = Number.isSafeInteger(id) ? await GearModel.findById(id) : null;
  if (!gear) {
    res.status(404).json({
      errors: [`Gear #${req.params.id} doesn't exist (or was removed).`],
    });
    return;
  }
  return gear;
};

// POST
async function createGear(req, res) {
  const { gear, errors } = GearModel.fromForm(req.body);
  if (errors.length) {
    return res.status(400).json({ errors });
  }
  const savedGear = await gear.save();
  res.json(savedGear);
}

// GET
async function readGear(req, res) {
  // Read category from the body
  const category = req.body.category || null;
  const gear = await GearModel.getGear(category);
  res.json({ gear });
}

// PUT /:id
async function updateGear(req, res) {
  // Will send 404 if not found
  const existing = await findGear(req, res);
  if (!existing) return;

  const { gear, errors } = GearModel.fromForm(req.body, existing);
  if (errors.length) {
    return res.status(400).json({ errors });
  }
  const savedGear = await gear.save();
  res.json(savedGear);
}

// DELETE /:id
async function deleteGear(req, res) {
  // Will send 404 if not found
  const existing = await findGear(req, res);
  if (!existing) return;

  const deleted = await GearModel.delete(existing);

  res.json({ deleted });
}

module.exports = { createGear, readGear, updateGear, deleteGear };
