import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaPhp,
  FaDatabase,
  FaGitAlt,
  FaLaravel,
} from "react-icons/fa";

import {
  SiJson,
  SiJquery,
} from "react-icons/si";

const skills = [
  { name: "HTML5", icon: <FaHtml5 />, level: 100 },
  { name: "CSS3", icon: <FaCss3Alt />, level: 90 },
  { name: "JavaScript", icon: <FaJs />, level: 80 },
  { name: "Bootstrap", icon: <FaBootstrap />, level: 95 },

  { name: "React.js", icon: <FaReact />, level: 80 },
  { name: "PHP", icon: <FaPhp />, level: 90 },
  { name: "MySQL", icon: <FaDatabase />, level: 95 },

  { name: "Git ", icon: <FaGitAlt />, level: 80 },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">

        <div className="section-heading">
          <span>MY SKILLS</span>
          <h2>
            Technologies I <span>Work With.</span>
          </h2>
          <p>
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        <div className="skills-dashboard">
          <div className="row g-4">

            {skills.map((skill, index) => (
              <div className="col-lg-4 col-md-6" key={skill.name}>
                <div className="skill-item">

                  <div className="skill-info">
                    <div className="skill-name-wrapper">

                      <div className="skill-tech-icon">
                        {skill.icon}
                      </div>

                      <span className="skill-name">
                        {skill.name}
                      </span>

                    </div>

                    <span className="skill-percentage">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="skill-progress">
                    <div
                      className="skill-progress-fill"
                      style={{
                        "--skill-width": `${skill.level}%`,
                        "--animation-delay": `${index * 0.15}s`,
                      }}
                    ></div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;