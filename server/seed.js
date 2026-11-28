// One-time setup: creates (or promotes) the hardcoded admin account, and adds
// starter projects/qualifications if those collections are empty.
// Run from the MyPortfolio folder:  npm run seed
import mongoose from "mongoose";
import config from "../config/config.js";
import User from "./models/user.model.js";
import Project from "./models/project.model.js";
import Qualification from "./models/qualification.model.js";

const owner = { firstname: "Amaru", lastname: "Livermore", email: "amarulivermore2@gmail.com" };

const starterProjects = [
  {
    title: "Personal portfolio",
    completion: "2026-10-01",
    description:
      "A multi-page React portfolio that brings coursework, skills, and contact information together in one responsive site.",
  },
  {
    title: "Interactive learning widgets",
    completion: "2026-09-20",
    description:
      "Small browser exercises exploring counters, controlled inputs, checkboxes, and dropdown interactions.",
  },
  {
    title: "Portfolio REST API",
    completion: "2026-11-05",
    description:
      "Express and MongoDB backend with CRUD APIs and JWT authentication for this portfolio.",
  },
];

const starterQualifications = [
  {
    title: "COMP229 Web Application Development",
    completion: "2026-12-15",
    description: "Centennial College - full-stack MERN coursework.",
  },
];

async function run() {
  await mongoose.connect(config.mongoUri);
  console.log("Connected to the database.");

  const { name, email, password } = config.admin;
  let admin = await User.findOne({ email });
  if (admin) {
    admin.role = "admin";
    admin.password = password; // resets it to the value in .env
    await admin.save();
    console.log(`Updated existing admin: ${email}`);
  } else {
    admin = await new User({ name, email, password, role: "admin" }).save();
    console.log(`Created admin: ${email}`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(starterProjects.map((p) => ({ ...owner, ...p })));
    console.log(`Added ${starterProjects.length} starter projects.`);
  }
  if ((await Qualification.countDocuments()) === 0) {
    await Qualification.insertMany(starterQualifications.map((q) => ({ ...owner, ...q })));
    console.log(`Added ${starterQualifications.length} starter qualification(s).`);
  }

  await mongoose.disconnect();
  console.log("Done.");
}

run().catch(async (err) => {
  console.error("Seed failed:", err.message);
  await mongoose.disconnect();
  process.exit(1);
});
