"use client";

import htmlLogo from "../assets/images/tech1.png";
import cssLogo from "../assets/images/tech2.png";
import angularLogo from "../assets/images/tech3.png";
import androidLogo from "../assets/images/tech4.png";
import shopifyLogo from "../assets/images/tech5.webp";
import adsLogo from "../assets/images/tech6.webp";
import wordpressLogo from "../assets/images/tech7.webp";

const technologies = [
  htmlLogo,
  cssLogo,
  angularLogo,
  androidLogo,
  shopifyLogo,
  adsLogo,
  wordpressLogo,
];

export default function TechnologySlider() {
  return (
    <section className="technology-slider-section overflow-hidden">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-4xl font-bold mb-14">
          Technologies We Specialize In
        </h2>

        <div className="slider-container">

          <div className="slider-track">

            {[...technologies, ...technologies].map((logo, index) => (
              <div key={index} className="logo-item">
                <img
                  src={logo.src}
                  alt="Technology"
                  className="h-16 object-contain"
                />
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}