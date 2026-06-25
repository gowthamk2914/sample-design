import logo from "../../assets/icons/Sigma Logo Dark 3.svg";

import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaFacebookF,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-company">

          <img
            src={logo.src}
            alt="Sigma Digitec"
            className="footer-logo"
          />

          <p className="footer-company-desc">
            Sigma Digitec empowers businesses with innovative
            digital solutions that accelerate growth, drive
            transformation, and create lasting value in the
            digital era.
          </p>

          <div className="footer-social">

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="#" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

          </div>

        </div>

        {/* Services */}

        <div className="footer-column">

          <h3>Services</h3>

          <ul>
            <li><a href="#">Digital Product Engineering</a></li>
            <li><a href="#">Agile Development</a></li>
            <li><a href="#">Digital Application Services</a></li>
            <li><a href="#">Quality Engineering</a></li>
            <li><a href="#">Infrastructure Management</a></li>
            <li><a href="#">AI & Automation</a></li>
          </ul>

        </div>

        {/* Company */}

        <div className="footer-column">

          <h3>Company</h3>

          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Partnerships</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">CSR</a></li>
            <li><a href="#">Blogs</a></li>
          </ul>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact Us</h3>

          <ul className="footer-contact">
            <li>Door No 19-1/22, First Floor</li>

            <li>Govindasamy Naidu Layout,</li>

            <li>Singanallur, Coimbatore - 641005</li>

            <li>+91 95665 66699</li>

            <li>info@sigmadigitec.com</li>
          </ul>

        </div>

      </div>

      {/* Bottom Bar */}

      <div className="footer-bottom">

        <p>
          © 2026 Sigma Digitec. All Rights Reserved.
        </p>

        <div className="footer-bottom-links">

          <a href="#">Terms of Use</a>

          <span>|</span>

          <a href="#">Privacy Policy</a>

        </div>

      </div>

    </footer>
  );
}