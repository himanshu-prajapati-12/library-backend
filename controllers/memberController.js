import Member from "../models/Member.js";

export const createMember = async (req, res) => {
  res.json(await Member.create(req.body));
};

export const getMembers = async (req, res) => {
  res.json(await Member.find());
};
