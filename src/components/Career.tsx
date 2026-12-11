import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Self Learning Journey</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
             Started web development with HTML, CSS and JavaScript.
             Built multiple personal projects and learned React, Git and modern frontend workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Personal & Client Projects</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
             Built responsive websites and full-stack applications using React, Node.js and MongoDB.
             Focused on clean UI/UX, performance optimization and modern development practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer Intern</h4>
                <h5>Lenovo</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
             Working on modern web applications using React and TypeScript.
             Collaborating with engineers to build scalable and user-friendly solutions.
             Contributing to feature development, bug fixes, and performance improvements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
