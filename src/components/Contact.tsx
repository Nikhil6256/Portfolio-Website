import { useState, FormEvent } from "react";
import { MdArrowOutward, MdCopyright, MdCheckCircle } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa6";
import "./styles/Contact.css";

const EMAIL = "nikhilpvchoudhary@gmail.com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    if (!name || !email || !message) return;
    setStatus("submitting");

    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    // window.open(mailto, "_blank") leaves an empty tab behind in most
    // browsers; navigating the current page hands off to the mail app.
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        {/* Modern Contact Form Card */}
        <div className="contact-form-card">
          <p className="section-eyebrow">
            <b>06</b> Get in touch
          </p>
          <h2 className="contact-form-title">
            Let's build something <span>together</span>
          </h2>
          <p className="contact-form-subtitle">
            Please contact me directly at{" "}
            <a
              href="mailto:nikhilpvchoudhary@gmail.com"
              className="contact-email-highlight"
            >
              nikhilpvchoudhary@gmail.com
            </a>{" "}
            or drop your info here.
          </p>

          {status === "success" ? (
            <div className="contact-success-state">
              <MdCheckCircle className="contact-success-icon" />
              <h3>Your email is ready to send!</h3>
              <p>
                Your mail app should have opened with the message filled in —
                just hit send. If nothing opened, write to me directly at{" "}
                <a href={`mailto:${EMAIL}`} className="contact-email-highlight">
                  {EMAIL}
                </a>
                .
              </p>
              <button
                type="button"
                className="contact-btn-reset"
                onClick={() => setStatus("idle")}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="emailAddress">Email Address</label>
                  <input
                    id="emailAddress"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="contact-form-group">
                <label htmlFor="userMessage">Your Message</label>
                <textarea
                  id="userMessage"
                  required
                  rows={4}
                  placeholder="Tell me about your project, role or idea..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <p className="contact-form-disclaimer">
                I'll never share your data with anyone else. Pinky promise!
              </p>

              <button
                type="submit"
                className="contact-form-submit"
                disabled={status === "submitting"}
              >
                <span>
                  {status === "submitting" ? "Opening mail app..." : "Send Message"}
                </span>
                <FaChevronRight className="contact-btn-arrow" />
              </button>
            </form>
          )}
        </div>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:nikhilpvchoudhary@gmail.com" data-cursor="disable">
                nikhilpvchoudhary@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+916005067935" data-cursor="disable">
                +91 6005067935
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://www.github.com/Nikhil6256"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/nikhil-choudhary-22g"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Resume <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Nikhil Choudhary</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
