import Enrollment from "../models/Enrollment.js";

export const enrollInternship = async (req, res) => {
  const { userId, internshipId } = req.body;

  const alreadyExist = await Enrollment.findOne({ userId, internshipId });
  if (alreadyExist) {
    return res.status(400).json({
      success: false,
      message: "Already Applied!"
    });
  }

  await Enrollment.create({ userId, internshipId });

  res.json({ success: true, message: "Applied successfully!" });
};
