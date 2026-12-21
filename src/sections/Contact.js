
import React, { useState, useEffect } from "react";

import {
  FiMail,
  FiLinkedin,
  FiGithub,
  FiArrowUpRight,
  FiSend,
  FiUser,
  FiMessageSquare,
  FiCheckCircle
} from "react-icons/fi";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submittedData, setSubmittedData] = useState(null);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData({ ...formData });

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  // AUTO DISMISS ALERT AFTER 4 SECONDS
  useEffect(() => {

    if (submittedData) {

      const timer = setTimeout(() => {
        setSubmittedData(null);
      }, 4000);

      return () => clearTimeout(timer);
    }

  }, [submittedData]);

  return (
    <section className="contact-section" id="contact">

      <div className="container">

        {/* SECTION HEADING */}
        <div className="section-heading">

          <span>GET IN TOUCH</span>

          <h2>
            Let's Work <span>Together.</span>
          </h2>

          <p>
            Have an opportunity or a project in mind?
            I'd love to hear from you.
          </p>

        </div>

        <div className="contact-box">

          <div className="row g-5">

            {/* LEFT SIDE */}
            <div className="col-lg-5">

              <div className="contact-info">

                <span className="contact-small-title">
                  LET'S CONNECT
                </span>

                <h3>
                  Let's create something
                  <span> meaningful.</span>
                </h3>

                <p className="contact-description">
                  I'm always interested in learning,
                  collaborating and exploring new
                  opportunities in web development.
                  Feel free to send me a message!
                </p>

                {/* EMAIL */}
                <a
                  href="mailto:your-email@example.com"
                  className="contact-email"
                >
                  <FiMail />
                  your-email@example.com
                  <FiArrowUpRight />
                </a>

                {/* SOCIAL LINKS */}
                <div className="contact-socials">

                  <a
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin />
                  </a>

                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <FiGithub />
                  </a>

                  <a
                    href="mailto:your-email@example.com"
                    aria-label="Email"
                  >
                    <FiSend />
                  </a>

                </div>

                {/* DECORATION */}
                <div className="contact-decoration">

                  <FiMessageSquare />

                  <span>
                    Have a great idea? Let's talk!
                  </span>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-7">

              {/* LAVENDER SUCCESS ALERT */}
              {submittedData && (

                <div
                  className="contact-success-alert"
                  role="alert"
                >

                  <div className="success-content">

                    <FiCheckCircle />

                    <div>

                      <h5>
                        Message Submitted!
                      </h5>

                      <p>
                        Thank you, {submittedData.name}!
                        Your message has been received.
                      </p>

                    </div>

                  </div>


                </div>

              )}

              {/* CONTACT FORM */}
              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                <div className="form-heading">

                  <h3>Send Me a Message</h3>

                  <p>
                    I'd love to hear from you.
                  </p>

                </div>

                <div className="row g-3">

                  {/* NAME */}
                  <div className="col-md-6">

                    <label htmlFor="name">
                      Your Name
                    </label>

                    <div className="input-wrapper">

                      <FiUser />

                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                  {/* EMAIL */}
                  <div className="col-md-6">

                    <label htmlFor="email">
                      Email Address
                    </label>

                    <div className="input-wrapper">

                      <FiMail />

                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                  {/* MESSAGE */}
                  <div className="col-12">

                    <label htmlFor="message">
                      Your Message
                    </label>

                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>

                  </div>

                  {/* SUBMIT BUTTON */}
                  <div className="col-12">

                    <button
                      type="submit"
                      className="contact-submit-btn"
                    >
                      Send Message
                      <FiSend />
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
