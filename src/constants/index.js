import {
  mobile,
  backend,
  creator,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  bootstrap,
  expressjs,
  java,
  figma,
} from "../assets";


import eliteSportsImg from "../assets/elite-sports.png";
import zomatoCloneImg from "../assets/Zomato clone.png";
import SigmaGPTImg from "../assets/SigmaGPT.png";
import TripHavenImg from "../assets/TripHaven.png";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  // {
  //   title: "Web Developer",
  //   icon: web,
  // },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Full Stack Developer",
    icon: creator,
  },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "git", icon: git },
  { name: "figma", icon: figma },
  { name: "bootstrap", icon: bootstrap },
  { name: "Express.js", icon: expressjs },
  { name: "Java", icon: java },
];

// Empty arrays kept for future use
const experiences = [];
const testimonials = [];

const projects = [
  {
    name: "TripHaven  Full Stack Travel Listing Platform",
    description:
      "TripHaven is a full-stack Airbnb-inspired travel platform that enables users to create listings, upload images, and post reviews with secure authentication and authorization. Built to showcase real-world backend logic, database design, and deployment practices. Tech Stack: Frontend, Backend, Database, Authentication, Cloud Storage",
    tags: [
      { name: "HTML,CSS,Bootstrap", color: "green-text-gradient" },
      { name: "Node.JS", color: "green-text-gradient" },
      { name: "Express.js", color: "blue-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "Passport.js", color: "orange-text-gradient" },
      { name: "Cloudinary", color: "orange-text-gradient" },
    ],
    image: TripHavenImg, 
    source_code_link:
      "https://github.com/ripunchaudhary/TripHaven-Full-Stack-Travel-Listing-Platform",
  },
  {
    name: "SigmaGPT  Full Stack AI Chat Application",
    description:
      "SigmaGPT is a full-stack AI-powered chat application inspired by ChatGPT. It allows users to create chat threads, send messages, and receive AI-generated responses with a smooth typing animation and persistent chat history. This project was built to demonstrate modern frontend + backend development, API integration, database design, and real-world practices.",
    tags: [
      { name: "REACT", color: "blue-text-gradient" },
      { name: "NodeJS, Express", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "OpenAI API", color: "orange-text-gradient" },
    ],
    image: SigmaGPTImg, 
    source_code_link:
      "https://github.com/ripunchaudhary/SigmaGPT",
  },
  {
    name: "Elite Sports Arena",
    description:
      "Elite Sports Arena, a dynamic and modern sports-themed website built using HTML, CSS, and JavaScript, designed to provide an engaging experience for sports enthusiasts. The website features an animated hero section with custom GSAP scroll effects that create smooth and visually appealing transitions.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
      { name: "ScrollTrigger", color: "pink-text-gradient" },
    ],
    image: eliteSportsImg, 
    source_code_link:
      "https://ripunchaudhary.github.io/Elite-Sports-Arena/",
  },
  {
    name: "Zomato Clone",
    description:
      "fully responsive front-end clone of Zomato built using HTML, CSS, and JavaScript, showcasing my skills in responsive design and interactive UI components. It features a responsive navbar, custom cursor, tabs for Delivery, Dining Out, and Nightlife, restaurant cards with hover effects, filter buttons, and smooth sliders for collections and explore sections.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
    ],
    image: zomatoCloneImg, 
    source_code_link:
      "https://ripunchaudhary.github.io/Zomato-Clone/",
  },
  // {
  //   name: "Zomato Clone",
  //   description:
  //     "fully responsive front-end clone of Zomato built using HTML, CSS, and JavaScript, showcasing my skills in responsive design and interactive UI components. It features a responsive navbar, custom cursor, tabs for Delivery, Dining Out, and Nightlife, restaurant cards with hover effects, filter buttons, and smooth sliders for collections and explore sections.",
  //   tags: [
  //     { name: "HTML", color: "blue-text-gradient" },
  //     { name: "CSS", color: "green-text-gradient" },
  //     { name: "JavaScript", color: "pink-text-gradient" },
  //   ],
  //   image: zomatoCloneImg, 
  //   source_code_link:
  //     "https://ripunchaudhary.github.io/Zomato-Clone/",
  // },
];

export { services, technologies, experiences, testimonials, projects };
