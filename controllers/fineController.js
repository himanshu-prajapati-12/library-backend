import Fine from "../models/Fine.js";

export const createFine = async (req, res) => {
  res.json(await Fine.create(req.body));
};

export const getFines = async (req, res) => {
  res.json(await Fine.find());
};

export const payFine = async (req, res) => {
  await Fine.findByIdAndUpdate(req.params.id, { status: "Paid" });
  res.json({ message: "Paid" });
};
