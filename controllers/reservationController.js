import Reservation from "../models/Reservation.js";

/* POST /api/reservations */
export const createReservation = async (req, res) => {
  try {
    const { bookId, memberId, issueDate, returnDate } = req.body;

    if (!bookId || !memberId || !issueDate || !returnDate) {
      return res
        .status(400)
        .json({ message: "All fields are required" });
    }

    const reservation = await Reservation.create({
      bookId,
      memberId,
      issueDate,
      returnDate,
    });

    res.status(201).json(reservation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* GET /api/reservations  (with search) */
export const getReservations = async (req, res) => {
  try {
    const { search } = req.query;

    let filter = {};

    if (search) {
      filter = {
        $or: [
          { bookId: search },
          { memberId: search },
        ],
      };
    }

    const reservations = await Reservation.find(filter)
      .populate("bookId", "title")
      .populate("memberId", "name email")
      .sort({ createdAt: -1 });

    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
