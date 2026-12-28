
import React from "react";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiCode,
  FiInstagram
} from "react-icons/fi";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6 hero-content">
            

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Zainab
              <span className="hero-period">.</span>
            </h1>

            <h2>Full-Stack Web Developer</h2>

            <p className="hero-description">
              I'm an MIS graduate passionate about building
              modern, responsive and user-friendly web
              applications with clean and creative designs.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary-custom">
                Explore My Work <FiArrowUpRight />
              </a>

              <a href="#contact" className="btn-outline-custom">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/zainababuozeid123-png" target="_blank" rel="noreferrer">
                <FiGithub />
              </a>
              <a href="https://www.linkedin.com/in/zainab-abuozeid-1614883b9/" target="_blank" rel="noreferrer">
                <FiLinkedin />
              </a>
              <a href="https://www.instagram.com/_zainab_abozeid_/" target="_blank" rel="noreferrer">
                <FiInstagram />
                </a>
            </div>
          </div>

          
<div className="col-lg-6">
  <div className="hero-visual">

    {/* Decorative Background */}
    <div className="hero-blob"></div>
    <div className="hero-orbit orbit-one"></div>
    <div className="hero-orbit orbit-two"></div>

    {/* Main Profile Image */}
    <div className="hero-image-wrapper">
     <img
  src={`${process.env.PUBLIC_URL}/images/zainab-hero.png`}
  alt="Zainab - Full Stack Web Developer"
  className="hero-profile-image"
/>

      <div className="image-glow"></div>
    </div>

    {/* Floating Developer Card */}
    <div className="floating-dev-card">
      <div className="dev-card-icon">
        <FiCode />
      </div>

      <div>
        <strong>Web Developer</strong>
        <span>Turning ideas into reality</span>
      </div>
    </div>

   

    {/* Decorative Sparkles */}
    <div className="hero-sparkle sparkle-one">✦</div>
    <div className="hero-sparkle sparkle-two">✧</div>
    <div className="hero-sparkle sparkle-three">✦</div>

   

  </div>
</div>


        </div>
      </div>
    </section>
  );
}

export default Hero;
