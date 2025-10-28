// server/models/Enrollment.js
import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  internshipId: { type: mongoose.Schema.Types.ObjectId, ref: "Internship", required: true },
  appliedAt: { type: Date, default: Date.now }
});

enrollmentSchema.index({ userId: 1, internshipId: 1 }, { unique: true });

export default mongoose.model("Enrollment", enrollmentSchema);
