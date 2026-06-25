import blog1 from "../assets/images/blog1.jpg";
import blog2 from "../assets/images/blog2.jpg";
import blog3 from "../assets/images/blog3.jpg";
import blog4 from "../assets/images/blog4.jpg";
import blog5 from "../assets/images/blog5.jpg";

import { ArrowUpRight } from "lucide-react";

export default function Blogs() {
  return (
    <section className="blogs-section">

      <div className="blogs-container">

        {/* Heading */}

        <div className="blogs-heading">
          <h2>Latest Blogs & Industry Insights</h2>

          <p>
            Discover expert insights, industry trends, and innovative
            strategies to help your business thrive in an ever-evolving
            digital world. Stay informed with actionable ideas that drive
            growth, innovation, and long-term success.
          </p>
        </div>

        {/* Top Cards */}

        <div className="blogs-top-grid">

          {[
            { img: blog1, title: "Trusted Partnership" },
            { img: blog2, title: "Digital Excellence" },
            { img: blog3, title: "Unified Vision" },
          ].map((item, index) => (
            <a
  href="#"
  className="blog-small-card"
  key={index}
>

              <img
                src={item.img.src}
                alt={item.title}
              />

              <div className="blog-small-content">
                <h4>
                  {item.title}
                  <span> →</span>
                </h4>
              </div>

            </a>
          ))}

        </div>

        {/* Bottom Layout */}

        <div className="blogs-bottom-grid">

          {/* Large Card */}

          <a href="#" className="blog-large-card">

            <img
              src={blog4.src}
              alt="AI Business"
            />

            <div className="blog-overlay">

              <div>
                <h3>The Future of AI in Business</h3>

                <p>
                  Artificial intelligence is transforming the way
                  organizations operate, helping businesses automate
                  processes, improve customer experiences, and make
                  smarter decisions through data-driven insights.
                </p>
              </div>

              <button>
                <ArrowUpRight size={24} />
              </button>

            </div>

          </a>

          {/* Side Card */}

          <a className="blog-side-card">

            <div className="blog-side-content">

              <h4>DIGITAL TRANSFORMATION TRENDS</h4>

              <p>
                Explore the latest technologies helping businesses
                innovate, scale faster, and stay ahead in a competitive
                market.
              </p>

            </div>

            <img
              src={blog5.src}
              alt="VR"
            />

          </a>

        </div>

      </div>

    </section>
  );
}