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
                <h4>Web Developer Intern</h4>
                <h5>Upturn India Technologies</h5>
              </div>
              <h3>Jun 2026–Present</h3>
            </div>
            <p>
              Building and maintaining responsive client websites with HTML, CSS,
              JavaScript, jQuery, PHP, and Bootstrap. Deploying projects on Hostinger,
              handling client updates, improving page-load performance, and supporting
              API integration and CRUD operations.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>MERN Stack Training</h4>
                <h5>Testbook Institute · Pune</h5>
              </div>
              <h3>Jan–Jun 2025</h3>
            </div>
            <p>
              Completed hands-on training in HTML, CSS, JavaScript, Bootstrap,
              React.js, Node.js, Express.js, and MongoDB through practical
              full-stack web development projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Information Technology</h4>
                <h5>MET Bhujbal Knowledge City Institute</h5>
              </div>
              <h3>2022–2026</h3>
            </div>
            <p>
              Completed a Bachelor of Engineering in Information Technology,
              with coursework and projects focused on full-stack development,
              databases, blockchain, and software engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
