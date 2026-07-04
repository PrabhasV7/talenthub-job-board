import googleLogo from "../assets/images/companies/google.svg";
import microsoftLogo from "../assets/images/companies/microsoft.svg";
import amazonLogo from "../assets/images/companies/amazon.svg";
import adobeLogo from "../assets/images/companies/adobe.svg";
import netflixLogo from "../assets/images/companies/netflix.svg";
import atlassianLogo from "../assets/images/companies/atlassian.svg";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    logo: googleLogo,
    location: "Hyderabad",
    type: "Full Time",
    salary: "₹18 LPA",
    experience: "1-3 Years",
    featured: true,
    skills: ["React", "JavaScript", "Tailwind"],
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Microsoft",
    logo: microsoftLogo,
    location: "Bangalore",
    type: "Full Time",
    salary: "₹22 LPA",
    experience: "2-4 Years",
    featured: true,
    skills: ["Java", "Spring Boot", "Docker"],
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "React Developer",
    company: "Amazon",
    logo: amazonLogo,
    location: "Remote",
    type: "Remote",
    salary: "₹16 LPA",
    experience: "0-2 Years",
    featured: true,
    skills: ["React", "Redux", "TypeScript"],
    posted: "5 days ago",
  },
  {
    id: 4,
    title: "UI Engineer",
    company: "Adobe",
    logo: adobeLogo,
    location: "Hyderabad",
    type: "Hybrid",
    salary: "₹20 LPA",
    experience: "2+ Years",
    featured: true,
    skills: ["Figma", "React", "CSS"],
    posted: "Today",
  },
  {
    id: 5,
    title: "Software Engineer",
    company: "Netflix",
    logo: netflixLogo,
    location: "Remote",
    type: "Remote",
    salary: "₹28 LPA",
    experience: "3-5 Years",
    featured: true,
    skills: ["Java", "AWS", "Microservices"],
    posted: "3 days ago",
  },
  {
  id: 6,
  title: "Full Stack Developer",
  company: "Atlassian",
  logo: atlassianLogo,
  location: "Bangalore",
  type: "Hybrid",
  salary: "₹24 LPA",
  experience: "2-4 Years",
  featured: true,
  skills: ["React", "Node.js", "PostgreSQL"],
  posted: "Today",
 }
];

export default jobs;