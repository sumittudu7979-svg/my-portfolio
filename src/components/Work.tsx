import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    number: "01",
    title: "PortfolioX",
    category: "Personal Portfolio",
    feature: "Responsive Design",
    tech: "React, TypeScript, Vite",
    image: "/images/project1.png",
  },
  {
    number: "02",
    title: "ShopSphere",
    category: "E-commerce Website",
    feature: "Shopping Cart & Payment",
    tech: "React, Node.js, MongoDB",
    image: "/images/project2.png",
  },
  {
    number: "03",
    title: "TaskFlow",
    category: "Task Management",
    feature: "Task Tracking",
    tech: "React, Firebase",
    image: "/images/project3.png",
  },
  {
    number: "04",
    title: "ChatConnect",
    category: "Chat Application",
    feature: "Real-time Messaging",
    tech: "React, Socket.io, Node.js",
    image: "/images/project4.png",
  },
  {
    number: "05",
    title: "WeatherNow",
    category: "Weather App",
    feature: "Live Weather Data",
    tech: "React, API Integration",
    image: "/images/project5.png",
  },
];
const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    const padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
 <div className="work-box" key={index}>
    <div className="work-info">
      <div className="work-title">
        <h3>{project.number}</h3>

        <div>
          <h4>{project.title}</h4>
          <p>{project.category}</p>
        </div>
      </div>

      <div>
        <h4>Features</h4>
        <p>{project.feature} - {project.tech}</p>
      </div>
      <WorkImage image={project.image} />
    </div>
  </div>
))}
        </div>
      </div>
    </div>
  );
};

export default Work;
