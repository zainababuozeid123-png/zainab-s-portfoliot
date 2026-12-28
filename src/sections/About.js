
import React from "react";
import {
  FiBookOpen,
  FiCode,
  FiBriefcase,
  FiArrowUpRight,
  FiTarget
} from "react-icons/fi";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h2>More About <span>Me.</span></h2>
          <p>A little introduction about who I am and what I do.</p>
        </div>

        <div className="about-layout">

          <div className="about-left">
            <div className="about-visual">
              <div className="about-decoration"></div>

              <img
                src={`${process.env.PUBLIC_URL}/images/zainab-about.png`}
                alt="Zainab Abou Zeid"
                className="about-profile-image"
              />

              <div className="hero-sparkle sparkle-one">✦</div>
              <div className="hero-sparkle sparkle-two">✧</div>
              <div className="hero-sparkle sparkle-three">✦</div>
            </div>
          </div>

          <div className="about-right">
            <div className="about-content">
<p>
  I'm Zainab Abou Zeid, a Management Information Systems
  graduate passionate about web development.
</p>

<p>
  I enjoy building modern, responsive websites and
  continuously improving my skills through learning
  and practical projects.
</p>

              <div className="about-info-grid">

                <div className="about-info-item">
                  <FiBookOpen />
                  <div>
                    <h4>Education</h4>
                    <p>Bachelor's Degree – MIS</p>
                  </div>
                </div>

                <div className="about-info-item">
                  <FiCode />
                  <div>
                    <h4>Specialization</h4>
                    <p>Web Development</p>
                  </div>
                </div>

                <div className="about-info-item">
                  <FiBriefcase />
                  <div>
                    <h4>Internship</h4>
                    <p>Full-Stack Development</p>
                  </div>
                </div>
<div className="about-info-item">
                <FiTarget />

<div>
  <h4>My Goal</h4>
<p>Building Creative Web Experiences</p>
</div>
</div>
              </div>

              <a
                href={`${process.env.PUBLIC_URL}/cv.pdf`}
                target="_blank"
                rel="noreferrer"
                className="about-link"
              >
                View My CV <FiArrowUpRight />
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
