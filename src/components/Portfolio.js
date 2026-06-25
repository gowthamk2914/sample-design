import portfolio1 from "../assets/images/tag-img1.webp";
import portfolio2 from "../assets/images/tag-img2.jpg";
import portfolio3 from "../assets/images/tag-img3.jpg";
import portfolio4 from "../assets/images/tag-img4.jpg";

const portfolioData = [
  {
    image: portfolio1,
    tags: ["Mobile App", "Web App"],
  },
  {
    image: portfolio2,
    tags: ["Logo", "Graphic Design"],
  },
  {
    image: portfolio3,
    tags: ["Business Card", "Branding"],
  },
  {
    image: portfolio4,
    tags: ["Mobile & Web", "UI/UX"],
  },
];

export default function Portfolio() {
  return (
    <section className="portfolio-section">
      <div className="portfolio-container">

        <div className="portfolio-heading">
          <h2>
            "Driving Client Success Through Design"
          </h2>

          <p>
            From startups to established brands, we've partnered with
            businesses to create impactful websites that deliver real
            results. Discover the success stories behind our work.
          </p>
        </div>

        <div className="portfolio-grid">
          {portfolioData.map((item, index) => (
            <div key={index} className="portfolio-card">

              <div className="portfolio-image">
                <img
                  src={item.image.src}
                  alt="portfolio"
                />
              </div>

              <div className="portfolio-tags">
                {item.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}