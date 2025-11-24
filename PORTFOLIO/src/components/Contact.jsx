import React from "react";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <h2>Connect Me</h2>
      <p className="contact-sub">
      </p>

      <div className="contact-container">

        {/* LEFT SIDE — CONTACT FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit" className="send-btn">Send Message</button>
        </form>

        {/* RIGHT SIDE — DIRECT LINKS */}
        <div className="contact-info">
          <h3>Contact Info</h3>
          <p>Email:</p>
          <a href="mailto:nidhashareefghan@gmail.com" className="info-link">
            nidhashareefghan@gmail.com
          </a>

          <p>LinkedIn:</p>
          <a 
            href="https://www.linkedin.com/in/nidha-shareef/" 
            target="_blank" 
            className="info-link"
          >
           nidhashareef/linkedin
          </a>

          
        </div>
      </div>
    </section>
  );
};

export default Contact;
