import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courseName: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Enrollment", enrollmentSchema);