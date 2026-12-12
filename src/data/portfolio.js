import studentImage from "../assets/student-system.png";
import portfolioImage from "../assets/portfolio.png";

export const profile = {
  name: "Alexander De Leon",
  role: "Aspiring Full Stack Developer",
  bio: "BSIT student at Cavite State University - Bacoor City Campus. I build clean, responsive web applications with React, Tailwind CSS, FastAPI, and MySQL, and I enjoy turning ideas into working software.",
  email: "alexanderdeleonst111@gmail.com",
  github: "https://github.com/Zynice25",
  facebook: "https://www.facebook.com/Zynicee/",
  resume: "/resume.pdf", // the file is public/resume.pdf
};

export const projects = [
  {
    title: "Student Information System",
    image: studentImage,
    problem:
      "Student records need to be added, found, updated, and saved without re-typing them every time.",
    solution:
      "A web app to add, search, update, and delete student records, with XML file import and download.",
    tech: ["HTML", "CSS", "JavaScript", "XML"],
    role: "Developer: built the interface, record management logic, and XML import/export.",
    demo: "",
    code: "",
  },
  {
    title: "Personal Portfolio Website",
    image: portfolioImage,
    problem:
      "My skills, projects, and contact details needed one place that is easy to view on any device.",
    solution:
      "A responsive single-page website with an interactive slime, grouped skills, and project showcases.",
    tech: ["React", "Vite", "Tailwind CSS"],
    role: "Sole developer: designed and built the whole site.",
    demo: "",
    code: "",
  },
];