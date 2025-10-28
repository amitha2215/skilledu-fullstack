import mongoose from "mongoose";

const internshipSchema = new mongoose.Schema(
  {
    title: String,
    company: String,
    location: String,
    duration: String,
    pay: String,
    lastDate: String,
    openLink: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model("Internship", internshipSchema);
