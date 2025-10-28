// server/models/AppliedInternship.js
import mongoose from "mongoose";

const AppliedInternshipSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  userEmail: { type: String, required: true },
  internshipName: { type: String, required: true },
  appliedAt: { type: Date, default: Date.now }
});

// Prevent duplicates: same userEmail + internshipName
AppliedInternshipSchema.index({ userEmail: 1, internshipName: 1 }, { unique: true });

export default mongoose.model("AppliedInternship", AppliedInternshipSchema);
