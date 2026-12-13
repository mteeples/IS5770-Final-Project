const GearModel = require("../models/Gear");
const MemberModel = require("../models/Member");
const CheckoutModel = require("../models/Checkout");

// The new-checkout form needs the dropdown choices every time it's shown
const renderForm = async (res, username, form, errors = []) => {
  // Any routes that try to render the form will be redirected home instead
  if (!username) {
    return res.redirect("/");
  }

  const gear = await GearModel.getAvailable();
  const members = await MemberModel.getMembers();
  res.status(errors.length ? 400 : 200).render("Checkout/new", {
    title: "Check Out Gear",
    gear,
    members,
    form,
    errors,
    username,
  });
};

// GET /checkouts
const index = async (req, res) => {
  // Note that an unauthenticated user can see view checked-out items and mark as returned
  const username = req.session.passport?.user?.name || null;
  const open = await CheckoutModel.getOpen();
  const returned = await CheckoutModel.getRecentlyReturned(5);
  res.render("Checkout/index", {
    title: "Checkouts",
    open,
    returned,
    username,
  });
};

// GET /checkouts/new   optional: ?gearId=4 or ?memberId=2 to preselect a dropdown
const newForm = async (req, res) => {
  // Requires authenticated user
  const username = req.session.passport?.user?.name || null;
  await renderForm(res, username, {
    gearId: req.query.gearId,
    memberId: req.query.memberId,
    dueOn: "",
  });
};

// POST /checkouts   body: { gearId, memberId, dueOn }
const create = async (req, res) => {
  // Requires authenticated user
  const username = req.session.passport?.user?.name || null;
  const errors = await CheckoutModel.checkOut(req.body);
  if (errors.length) {
    return renderForm(res, username, req.body, errors);
  }
  res.redirect("/checkouts");
};

// POST /checkouts/:id/return
const markReturned = async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isSafeInteger(id)) {
    await CheckoutModel.markReturned(id);
  }
  // Send them back to whichever page had the button
  res.redirect(req.get("Referrer") || "/checkouts");
};

module.exports = { index, newForm, create, markReturned };
