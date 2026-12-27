import express from "express";
import auth from "../middleware/auth.js";
import Ticket from "../models/Ticket.js";

const router = express.Router();
router.use(auth); // every route below needs a token

router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    const ticket = await Ticket.create({ title, description, createdBy: req.user.id });
    res.status(201).json(ticket);
  } catch {
    res.status(400).json({ message: "Title and description are required" });
  }
});

router.get("/", async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { createdBy: req.user.id };
    res.json(await Ticket.find(filter).sort({ createdAt: -1 }));
  } catch {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.patch("/:id", async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }
  try {
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.json(ticket);
  } catch {
    res.status(400).json({ message: "Invalid ticket or status" });
  }
});
router.post("/:id/comments", async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    const isOwner = ticket.createdBy.toString() === req.user.id;
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed" });
    }

    ticket.comments.push({ text: req.body.text, by: req.user.role });
    await ticket.save();
    res.status(201).json(ticket);
  } catch {
    res.status(400).json({ message: "Could not add comment" });
  }
});
export default router;