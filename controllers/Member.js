const MemberModel = require("../models/Member");
const CheckoutModel = require("../models/Checkout");

// GET /members
const index = async (req, res) => {
  const username = req.session.passport?.user?.name || null;
  const members = await MemberModel.getMembers();
  res.render("Member/index", {
    title: "Members",
    members,
    newMember: {},
    errors: [],
    username,
  });
};

// POST /members   body: { firstName, lastName, email }
const create = async (req, res) => {
  const { member, errors } = await MemberModel.create(req.body);
  if (errors.length) {
    // Show the list again with the form still filled in
    const members = await MemberModel.getMembers();
    return res.status(400).render("Member/index", {
      title: "Members",
      members,
      newMember: member,
      errors,
    });
  }
  res.redirect(`/members/${member.id}`);
};

// GET /members/:id
const show = async (req, res) => {
  const username = req.session.passport?.user?.name || null;
  const id = Number(req.params.id);
  const member = Number.isSafeInteger(id)
    ? await MemberModel.findById(id)
    : null;
  if (!member) {
    return res.status(404).render("404", {
      title: "Not Found",
      message: `Member #${req.params.id} doesn't exist (or was removed).`,
    });
  }
  const { current, past } = await CheckoutModel.getForMember(member.id);
  res.render("Member/show", {
    title: member.getFullName(),
    member,
    current,
    past,
    username,
  });
};

module.exports = { index, create, show };
