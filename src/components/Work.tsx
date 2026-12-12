import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Academic Document Verification",
    category: "Blockchain Document Verification Platform",
    description:
      "An Ethereum-based platform for verifying academic documents and their authenticity.",
    features: [
      "Blockchain-backed academic document verification",
      "Secure document validation workflow",
    ],
    tools: "React.js, Node.js, Express.js, MongoDB, Solidity, Hardhat, Ethers.js",
    image: "/images/placeholder.webp",
    github: "https://github.com/gauravshevkar",
    live: "",
  },
  {
    title: "Roxiler Store Rating System",
    category: "Full-Stack Store Rating Application",
    description:
      "A full-stack application for rating stores, with role-based access for Admins, Store Owners, and Users.",
    features: [
      "Role-based authentication and store listings with 1–5 star ratings",
      "Admin dashboard for managing users and stores",
      "Owner analytics with average ratings and user feedback",
      "JWT authentication and bcrypt password hashing",
    ],
    tools: "React.js, Node.js, Express.js, MySQL, Sequelize, JWT, Axios, CSS",
    image: "/images/placeholder.webp",
    github: "https://github.com/gauravshevkar/Roxiler_FullStack_Challenge",
    live: "https://roxiler-frontend-elag.onrender.com/",
  },
  {
    title: "TDC Matchmaker",
    category: "AI-Powered Matchmaking Dashboard",
    description:
      "An internal matchmaking platform for The Date Crew to manage customer profiles, find compatible matches, and create personalized introductions with Google Gemini AI.",
    features: [
      "Secure matchmaker authentication and customer management",
      "Weighted rule-based matching and AI compatibility scoring",
      "Gemini-generated introduction emails with quota fallback",
      "Customer status tracking, meeting notes, and profile management",
    ],
    tools:
      "React.js, Node.js, Express.js, MongoDB, Mongoose, Gemini 2.5 Flash, JWT, Axios, CSS",
    image: "/images/placeholder.webp",
    github: "https://github.com/gauravshevkar/TDC_Matchmaker",
    live: "https://tdc-matchmaker-frontend.vercel.app/",
  },
  {
    title: "Movie Library",
    category: "Movie Discovery & Watchlist App",
    description:
      "A React application for discovering movies, searching by title, and managing a watchlist with movie data from the OMDb API.",
    features: [
      "Browse curated movie collections and search by title",
      "Add and remove movies from a personal watchlist",
      "Persistent watchlist stored in browser LocalStorage",
      "Separate Home and Watchlist pages",
    ],
    tools:
      "React.js, JavaScript, React Router DOM, OMDb API, CSS/Tailwind CSS, LocalStorage, React Hooks",
    image: "/images/movie-library.png",
    github: "https://github.com/gauravshevkar/verto-challenge-Movie-Library",
    live: "https://verto-challenge-movie-library.vercel.app/",
  },
  {
    title: "Cine Gateway",
    category: "Semi-Dynamic Movie Portal",
    description:
      "A movie portal with user authentication, guest access, movie management, and dedicated admin and user dashboards.",
    features: [
      "Login, signup, and guest access",
      "JSON-based movie management and upcoming-movie carousel",
      "Separate Admin and User portals",
      "Session handling with countdown timers",
    ],
    tools: "JavaScript, JSON, CSS",
    image: "/images/cine-gateway.png",
    github: "",
    live: "http://cinegatewa.free.nf/",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <p className="carousel-description">
                          {project.description}
                        </p>
                        <div className="carousel-features">
                          <span className="tools-label">Key Features</span>
                          <ul>
                            {project.features.map((feature) => (
                              <li key={feature}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="carousel-tools">
                          <span className="tools-label">Tech Stack</span>
                          <p>{project.tools}</p>
                        </div>
                        <div className="carousel-links">
                          {project.live && (
                            <a href={project.live} target="_blank" rel="noreferrer">
                              Live Demo
                            </a>
                          )}
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer">
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.github || project.live}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
