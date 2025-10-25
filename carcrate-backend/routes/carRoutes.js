import express from "express";
import Car from "../models/car.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all cars
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find().populate("owner", "email");
    res.json(cars);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new car
router.post("/", protect, async (req, res) => {
  try {
    const car = await Car.create({ ...req.body, owner: req.user._id });
    res.json(car);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update car
router.put("/:id", protect, async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(car);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete car
router.delete("/:id", protect, async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: "Car deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
