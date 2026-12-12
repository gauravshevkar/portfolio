import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/gaurav-shevkar"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — Gaurav Shevkar
              </a>
            </p>
            <p><a href="mailto:gauravshevkar04@gmail.com">gauravshevkar04@gmail.com</a></p>
            <p><a href="tel:+918999395707">+91 8999395707</a></p>
            <h4>Education</h4>
            <p>
              B.E., Information Technology, MET Bhujbal Knowledge City Institute
              of Engineering — Completed 2026
            </p>
            <p>
               12th Science, Niphad Taluka Education Society Late B. P. Patil Jr. College Of Science — 2020–2022
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/gauravshevkar"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/gaurav-shevkar/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Gaurav Shevkar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
