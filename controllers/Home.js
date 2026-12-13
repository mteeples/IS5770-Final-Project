const GearModel = require("../models/Gear");
const MemberModel = require("../models/Member");
const CheckoutModel = require("../models/Checkout");

// GET /
const index = async (req, res) => {
  const stats = {
    gear: await GearModel.count(),
    members: await MemberModel.count(),
    checkedOut: await CheckoutModel.countOpen(),
    overdue: await CheckoutModel.countOverdue(),
  };
  const dueNext = await CheckoutModel.getOpen();

  // Get recently viewed items from the session to display
  const recentlyViewed = req.session.recentlyViewed || [];
  const username = req.session.passport?.user?.name || null;

  res.render("index", {
    title: "Dashboard",
    stats,
    dueNext,
    recentlyViewed,
    username,
  });
};

module.exports = { index };
