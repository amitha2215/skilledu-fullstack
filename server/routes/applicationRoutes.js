// server/routes/applicationRoutes.js
import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import Application from "../models/Application.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

/*
POST /api/applications/apply/:id
Body can be empty; server will use internships map to fill internshipName.
This prevents duplicate applications by same user for same internshipId.
*/

const INTERNSHIP_MAP = {
  "int-1": "Web Developer Intern",
  "int-2": "Digital Marketing Intern",
  "int-3": "Data Science Intern",
  "int-4": "UI/UX Design Intern",
  "int-5": "Machine Learning Intern",
};

router.post("/apply/:id", authMiddleware, async (req, res) => {
  try {
    const internshipId = req.params.id;
    const internshipName = INTERNSHIP_MAP[internshipId] || req.body.internshipName || "Unknown Internship";

    // check existing
    const exists = await Application.findOne({ userId: req.user._id, internshipId });
    if (exists) return res.status(400).json({ message: "Already applied" });

    const app = await Application.create({
      userId: req.user._id,
      userEmail: req.user.email,
      internshipId,
      internshipName,
    });

    return res.json({ message: "Applied", application: app });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// get current user's applications
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user._id }).sort({ appliedAt: -1 });
    return res.json(apps);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
