
import React from "react";
import {
  FiUser,
  FiBookOpen,
  FiCode,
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

        <div className="row align-items-center g-5">

          <div className="col-lg-5">
           <div className="about-visual">
  <div className="about-decoration"></div>

  <img
    src="/images/zainab-about.png"
    alt="Zainab Abou Zeid"
    className="about-profile-image"
  />

    {/* Decorative Sparkles */}
    <div className="hero-sparkle sparkle-one">✦</div>
    <div className="hero-sparkle sparkle-two">✧</div>
    <div className="hero-sparkle sparkle-three">✦</div>
    
    {/* Decorative Sparkles */}
    <div className="hero-sparkle sparkle-one">✦</div>
    <div className="hero-sparkle sparkle-two">✧</div>
    <div className="hero-sparkle sparkle-three">✦</div>
  
</div>
          </div>

          <div className="col-lg-7">
            <div className="about-content">
              <h3>
                Turning ideas into
                <span> digital experiences.</span>
              </h3>

              <p>
                I'm Zainab Abou Zeid, a fresh graduate in
                Management Information Systems from the
                Islamic University of Lebanon.
              </p>

              <p>
                I have a strong interest in web development
                and enjoy creating modern, responsive and
                user-friendly websites. Through academic
                projects, I gained practical experience
                working with front-end and back-end
                technologies.
              </p>

              <p>
                I'm currently expanding my skills in React
                and continuously learning new technologies
                to grow as a developer.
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
                  <FiTarget />
                  <div>
                    <h4>Current Focus</h4>
                    <p>React & Laravel</p>
                  </div>
                </div>

                <div className="about-info-item">
                  <FiUser />
                  <div>
                    <h4>Approach</h4>
                    <p>Creative & Detail-Oriented</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
