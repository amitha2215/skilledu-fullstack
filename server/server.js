// server/server.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import internshipRoutes from "./routes/internshipRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/skilledu";
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log("MongoDB connected"))
  .catch(err => console.error("Mongo connect error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/", (req,res)=> res.send("SkillEdu API running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server listening ${PORT}`));
