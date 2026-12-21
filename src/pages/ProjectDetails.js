
import React, { useState, useEffect } from "react";

import { useParams, Link } from "react-router-dom";

import {
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight
} from "react-icons/fi";

import projects from "../data/projects";

function ProjectDetails() {

  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === id
  );

  const [activeImage, setActiveImage] = useState(0);

  // Reset carousel when changing project
  useEffect(() => {
    setActiveImage(0);
  }, [id]);

  // Next Image
  const nextImage = () => {
    setActiveImage((prev) =>
      (prev + 1) % project.images.length
    );
  };

  // Previous Image
  const prevImage = () => {
    setActiveImage((prev) =>
      (prev - 1 + project.images.length) % project.images.length
    );
  };

  // Project Not Found
  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project Not Found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (

    <main className="project-details-page">

      <div className="container">

        {/* Back Link */}

        <Link to="/#projects" className="back-link">
          <FiArrowLeft />
          Back to Projects
        </Link>


        {/* Project Header */}

        <div className="simple-project-header">

          <span className="details-small-title">
            PROJECT {project.number}
          </span>

          <h1>
            {project.title}
            <span>.</span>
          </h1>

        </div>


        {/* Project Image Carousel */}

        <div className="project-carousel">

          {/* Main Image */}

          <img
            key={activeImage}
            src={project.images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            className="carousel-image"
          />


          {/* Image Overlay */}

          <div className="carousel-overlay">

            {/* Previous Button */}

            <button
              className="carousel-arrow"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <FiChevronLeft />
            </button>


            {/* Image Information */}

            <div className="carousel-info">

              <span>

          <p>{project.description}</p></span>

              <p>
                {String(activeImage + 1).padStart(2, "0")}
                {" / "}
                {String(project.images.length).padStart(2, "0")}
              </p>

            </div>


            {/* Next Button */}

            <button
              className="carousel-arrow"
              onClick={nextImage}
              aria-label="Next image"
            >
              <FiChevronRight />
            </button>

          </div>


          {/* Carousel Indicators */}

          <div className="carousel-indicators">

            {project.images.map((image, index) => (

              <button
                key={image}
                className={
                  activeImage === index ? "active" : ""
                }
                onClick={() => setActiveImage(index)}
                aria-label={`Go to image ${index + 1}`}
                aria-current={
                  activeImage === index ? "true" : undefined
                }
              />

            ))}

          </div>

        </div>


        {/* Project Information */}

        <div className="simple-project-content">

          {/* Overview */}

          <div>

            <span className="details-small-title">
              ABOUT THE PROJECT
            </span>

            <h2>Overview</h2>

            <p>{project.overview}</p>

           

          </div>


          {/* Technologies */}

          <div className="simple-technologies">

            <h3>Technologies Used</h3>

            <div className="details-tech">

              {project.technologies.map((tech) => (

                <span key={tech}>
                  {tech}
                </span>

              ))}

            </div>

          </div>

        </div>


        {/* Features */}

        <div className="simple-features">

          <h3>Key Features</h3>

          <ul>

            {project.features.map((feature, index) => (

              <li key={index}>
                {feature}
              </li>

            ))}

          </ul>

        </div>

      </div>

    </main>

  );
}

export default ProjectDetails;
