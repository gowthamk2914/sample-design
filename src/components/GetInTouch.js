import contactImg from "../assets/images/get-in-touch.jpg";

export default function GetInTouch() {
  return (
    <section className="contact-section">

      <div className="contact-container">

        {/* Heading */}

        <div className="contact-heading">
          <h2>Get in touch</h2>

          <p>
            Reach out, and let's create a universe of possibilities together!
          </p>
        </div>

        {/* Contact Box */}

        <div className="contact-box">

          {/* Left Form */}

          <div className="contact-form-wrapper">

            <h3>Let's Connect</h3>

            <p>
              Let's build the future together. Partner with Sigma Digitec
              to create innovative digital experiences that drive growth
              and success.
            </p>

            <form>

              <div className="contact-row">
                <input type="text" placeholder="Last Name" />
                <input type="text" placeholder="First Name" />
              </div>

              <input type="email" placeholder="Email" />

              <input type="text" placeholder="Phone Number" />

              <textarea
                rows="5"
                placeholder="Message"
              ></textarea>

              <button type="submit">
                Send it to our team
              </button>

            </form>

          </div>

          {/* Right Image */}

          <div className="contact-image">
            <img
              src={contactImg.src}
              alt="Contact"
            />
          </div>

        </div>

        {/* Newsletter */}

        <div className="newsletter-box">

          <h3>Subscribe Newsletter</h3>

          <div className="newsletter-form">

            <input
              type="email"
              placeholder="Enter Email Address"
            />

            <button>
              Verify
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}