import React, { useState } from "react";
import {
  FiMail,
  FiLinkedin,
  FiGithub,
  FiInstagram,
  FiArrowUpRight,
  FiSend,
  FiUser,
  FiMessageSquare,
  FiCheckCircle
} from "react-icons/fi";

function Contact() {
  const [state, setState] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [sentName, setSentName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSentName(state.name);
    setState({ name: "", email: "", message: "" });
  };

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
                <span className="contact-small-title">LET'S CONNECT</span>

                <h3 >
                  Let's create something
                  <span> meaningful.</span>
                </h3>

              

                <a href="mailto:zainab.abuozeid123@gmail.com" className="contact-email">
                  <FiMail />
                  zainab.abuozeid123@gmail.com
                  <FiArrowUpRight />
                </a>

                <div className="contact-socials">
                      <a href="https://www.linkedin.com/in/zainab-abuozeid-1614883b9/" target="_blank" rel="noreferrer">

                    <FiLinkedin />
                  </a>
                   <a href="https://github.com/zainababuozeid123-png" target="_blank" rel="noreferrer">

                    <FiGithub />
                  </a>
                  <a href="https://www.instagram.com/_zainab_abozeid_/" target="_blank" rel="noreferrer" aria-label="Instagram">
                    <FiInstagram />
                  </a>
                </div>

                <div className="contact-decoration">
                  <FiMessageSquare />
                  <span>Have a great idea? Let's talk!</span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-7">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-heading">
                  <h3>Send Me a Message</h3>
                  <p>I'd love to hear from you.</p>
                </div>

                {sentName && (
                  <div className="contact-success-alert" role="status">
                    <div className="success-content">
                      <FiCheckCircle />
                      <div>
                        <h5>Thanks, {sentName}!</h5>
                        <p>Your message has been sent successfully.</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSentName("")}
                      aria-label="Close"
                    >
                      &times;
                    </button>
                  </div>
                )}

                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name">Your Name</label>
                    <div className="input-wrapper">
                      <FiUser />
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        placeholder="Your Name"
                        value={state.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="email">Email Address</label>
                    <div className="input-wrapper">
                      <FiMail />
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="your.email@example.com"
                        value={state.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Write your message here..."
                      value={state.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="contact-submit-btn">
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