import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Opportunity from "./models/Opportunity.js";
import Application from "./models/Application.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    await Application.deleteMany();
    await Opportunity.deleteMany();
    await User.deleteMany();

    const recruiter = await User.create({
      name: "Ananya Sharma",
      email: "recruiter@hiretrack.dev",
      password: "password123",
      role: "recruiter",
      companyName: "TechNova Labs",
      designation: "Technical Recruiter",
    });

    await User.create({
      name: "Pankaj Meena",
      email: "student@hiretrack.dev",
      password: "password123",
      role: "student",
      college: "MITS Gwalior",
      branch: "Computer Science",
      graduationYear: 2027,
      skills: ["React", "Node.js", "Java", "MongoDB", "SQL"],
      resumeUrl: "https://example.com/pankaj-resume.pdf",
    });

    await Opportunity.insertMany([
      {
        title: "Full Stack Developer Intern (MERN)",
        company: "TechNova Labs",
        type: "Internship",
        mode: "Remote",
        location: "Bengaluru / Remote",
        stipendOrSalary: "₹25,000 / month",
        duration: "6 Months",
        deadline: new Date("2026-12-25"),
        skillsRequired: ["React", "Node.js", "Express", "MongoDB", "Git"],
        description:
          "Build scalable student-facing web modules, REST APIs, and responsive UI components alongside our core engineering team.",
        responsibilities: [
          "Develop reusable React components and integrate REST endpoints",
          "Design MongoDB schemas and optimize API query performance",
          "Participate in code reviews and sprint deployments",
        ],
        eligibility: [
          "B.Tech / B.E. students graduating in 2026 or 2027",
          "Hands-on experience with JavaScript, React, and Node.js",
        ],
        postedBy: recruiter._id,
      },
      {
        title: "Software Engineer - Backend (Java & Node)",
        company: "CloudScale Systems",
        type: "Full-Time",
        mode: "Hybrid",
        location: "Pune, Maharashtra",
        stipendOrSalary: "₹8.5 LPA",
        duration: "Full-Time",
        deadline: new Date("2026-12-30"),
        skillsRequired: ["Java", "DSA", "SQL", "REST APIs", "Node.js"],
        description:
          "Join our platform engineering team to architect high-throughput microservices and database pipelines.",
        responsibilities: [
          "Write clean, testable backend services and SQL/NoSQL queries",
          "Collaborate with frontend teams on API contracts",
          "Debug latency bottlenecks and maintain service reliability",
        ],
        eligibility: [
          "Strong foundation in Data Structures, Algorithms, and OOPs",
          "2026 or 2027 B.Tech graduates from any circuit branch",
        ],
        postedBy: recruiter._id,
      },
      {
        title: "Frontend React Engineer Intern",
        company: "DesignCraft Studio",
        type: "Internship",
        mode: "Remote",
        location: "Remote",
        stipendOrSalary: "₹18,000 / month",
        duration: "3 Months",
        deadline: new Date("2026-12-20"),
        skillsRequired: ["React", "Tailwind CSS", "JavaScript", "HTML/CSS"],
        description:
          "Craft accessible, fast, and pixel-accurate user interfaces for modern SaaS dashboards.",
        responsibilities: [
          "Translate Figma wireframes into responsive React views",
          "Manage client-side state and API loading/error states cleanly",
        ],
        eligibility: [
          "Portfolio or GitHub projects demonstrating React proficiency",
        ],
        postedBy: recruiter._id,
      },
    ]);

    console.log("Database seeded with test accounts and 3 opportunities!");
    console.log("Student Login:   student@hiretrack.dev / password123");
    console.log("Recruiter Login: recruiter@hiretrack.dev / password123");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedDatabase();