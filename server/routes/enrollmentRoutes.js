// server/routes/enrollmentRoutes.js
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Enrollment from "../models/Enrollment.js";
import Internship from "../models/Internship.js";

const router = express.Router();

router.post("/apply", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { internshipId } = req.body;
    if (!internshipId) return res.status(400).json({ message: "internshipId required" });

    // ensure internship exists
    const intern = await Internship.findById(internshipId);
    if (!intern) return res.status(404).json({ message: "Internship not found" });

    // create unique enrollment (index prevents duplicates)
    const enroll = new Enrollment({ userId, internshipId });
    await enroll.save();
    res.json({ message: "Applied successfully" });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "Already applied to this internship" });
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// get current user's applications
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const apps = await Enrollment.find({ userId }).populate("internshipId").lean();
    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
