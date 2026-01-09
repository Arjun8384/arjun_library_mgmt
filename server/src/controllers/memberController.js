import Member from '../models/Member.js';

export const getMembers = async (req, res) => {
  const members = await Member.find({}).sort({ membershipId: 1 });
  res.json(members);
};

export const createMember = async (req, res) => {
  const member = new Member(req.body);
  const created = await member.save();
  res.status(201).json(created);
};

export const getMember = async (req, res) => {
  const member = await Member.findOne({ membershipId: req.params.id });
  res.json(member);
};

export const updateMember = async (req, res) => {
  const member = await Member.findOneAndUpdate(
    { membershipId: req.params.id }, 
    req.body, 
    { new: true }
  );
  res.json(member);
};
