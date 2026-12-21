
import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCode
} from "react-icons/fi";

import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span>MY SELECTED WORK</span>

          <h2>
            Featured <span>Projects.</span>
          </h2>

          <p>
            A collection of academic and personal projects
            that reflect my learning and development journey.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="row g-4">

          {projects.map((project) => (
            <div
              className="col-lg-4 col-md-6"
              key={project.id}
            >
              <ProjectCard project={project} />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}


// PROJECT CARD COMPONENT

function ProjectCard({ project }) {
  return (
    <div className="project-card">

      <div className="project-card-top">

        <span className="project-number">
          {project.number}
        </span>

      </div>

      {/* Project Preview */}
      <div className="project-preview">

        <div className="preview-decoration">
          <FiCode />
        </div>

        <span>{project.category}</span>

        <h3>{project.title}</h3>

        <p>DESIGN • DEVELOPMENT</p>

      </div>

      {/* Project Content */}
      <div className="project-card-content">

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        {/* Technologies */}
        <div className="project-technologies">

          {project.technologies.map((tech) => (
            <span key={tech}>
              {tech}
            </span>
          ))}

        </div>

        {/* Project Details Link */}
        <Link
          to={`/project/${project.id}`}
          className="project-details-link"
          aria-label={`View ${project.title} details`}
        >
          <span>View Project Details</span>
          <FiArrowUpRight />
        </Link>

      </div>

    </div>
  );
}

export default Projects;
