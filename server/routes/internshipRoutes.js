// server/routes/internshipRoutes.js
import express from "express";

/*
  For simplicity we return a fixed list of 5 tech internships.
  Each has id (string), title, company, location, duration, pay, description, applyLink (external url)
*/

const router = express.Router();

const INTERNSHIPS = [
  {
    id: "int-1",
    title: "Web Developer Intern",
    company: "Acme Tech",
    location: "Remote",
    duration: "3 months",
    pay: "₹10,000",
    description: "Work on React apps, build components, collaborate with engineers.",
    applyLink: "https://internshala.com/internship/web-development",
  },
  {
    id: "int-2",
    title: "Digital Marketing Intern",
    company: "Bright Ads",
    location: "Remote",
    duration: "2 months",
    pay: "₹5,000",
    description: "Social media campaigns, analytics, SEO basics.",
    applyLink: "https://internshala.com/internship/digital-marketing",
  },
  {
    id: "int-3",
    title: "Data Science Intern",
    company: "Data Labs",
    location: "Remote",
    duration: "3 months",
    pay: "₹12,000",
    description: "Data cleaning, feature engineering, modelling projects.",
    applyLink: "https://internshala.com/internship/data-science",
  },
  {
    id: "int-4",
    title: "UI/UX Design Intern",
    company: "DesignHub",
    location: "Remote",
    duration: "2 months",
    pay: "₹8,000",
    description: "Wireframing, prototypes, user research.",
    applyLink: "https://internshala.com/internship/ui-ux-design",
  },
  {
    id: "int-5",
    title: "Machine Learning Intern",
    company: "ML Works",
    location: "Remote",
    duration: "4 months",
    pay: "₹15,000",
    description: "Train models, experiment, deploy small services.",
    applyLink: "https://internshala.com/internship/machine-learning",
  },
];

router.get("/", (req, res) => {
  return res.json(INTERNSHIPS);
});

router.get("/:id", (req, res) => {
  const it = INTERNSHIPS.find(i => i.id === req.params.id);
  if (!it) return res.status(404).json({ message: "Not found" });
  return res.json(it);
});

export default router;
