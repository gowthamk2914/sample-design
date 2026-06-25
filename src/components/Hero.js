"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CountUp from "react-countup";
import hero1 from "../assets/images/hero.png";
import hero2 from "../assets/images/hero2.png";
import hero3 from "../assets/images/hero3.png";

const slides = [
  {
    image: hero1,
    subtitle: "Digital Product Engineering",
    title: "Shaping The Future\nThrough Digital Innovation",
    desc:
      "Empowering enterprises with AI-driven solutions, seamless product engineering, and transformative digital experiences.",
  },
  {
    image: hero2,
    subtitle: "AI & Automation",
    title: "Transforming Businesses\nWith Intelligent Solutions",
    desc:
      "Accelerate growth with cutting-edge AI technologies and automation strategies.",
  },
  {
    image: hero3,
    subtitle: "Digital Transformation",
    title: "Innovate Faster\nScale Smarter",
    desc:
      "Deliver exceptional customer experiences through modern digital platforms.",
  },
];

export default function Hero() {
const [current, setCurrent] = useState(0);

const statsRef = useRef(null);
const [startCount, setStartCount] = useState(false);

const touchStartX = useRef(0);
const touchEndX = useRef(0);
const isDragging = useRef(false);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [current]);


  // Start CountUp only when stats section is visible
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setStartCount(true);
        observer.disconnect(); // Run only once
      }
    },
    {
      threshold: 0.8,
      rootMargin: "-100px 0px",
    }
  );

  if (statsRef.current) {
    observer.observe(statsRef.current);
  }

  return () => observer.disconnect();
}, []);



  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  // Mobile Swipe

const handleTouchStart = (e) => {
  touchStartX.current = e.changedTouches[0].screenX;
  touchEndX.current = e.changedTouches[0].screenX;
};

  const handleTouchMove = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = () => {
    const distance =
      touchStartX.current - touchEndX.current;

    if (distance > 50) {
      nextSlide();
    }

    if (distance < -50) {
      prevSlide();
    }
  };

  // Desktop Drag

const handleMouseDown = (e) => {
  isDragging.current = true;
  touchStartX.current = e.clientX;
  touchEndX.current = e.clientX;
};

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    touchEndX.current = e.clientX;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;

    const distance =
      touchStartX.current - touchEndX.current;

    if (distance > 50) {
      nextSlide();
    }

    if (distance < -50) {
      prevSlide();
    }

    isDragging.current = false;
  };

  return (
    <section
      className="relative h-[900px] overflow-visible cursor-grab active:cursor-grabbing"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === current
              ? "opacity-100 scale-100 z-10"
              : "opacity-0 scale-105 z-0"
          }`}
        >
          {/* Background Image */}
          <img
            src={slide.image.src}
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/10"></div>

          {/* Content */}
          <div className="relative z-20 h-full flex items-center justify-center">
            <div className="text-center max-w-4xl px-6 hero-texts-wrapper">
              <p className="uppercase text-[13px] tracking-wider font-medium text-black">
                {slide.subtitle}
              </p>

              <h1 className="banner-main-text mt-4 leading-[1.1] font-bold text-black whitespace-pre-line">
                {slide.title}
              </h1>

              <p className="mt-6 text-[22px] text-black/70 hero-description-text">
                {slide.desc}
              </p>

              <button className="mt-10 bg-[#9ad3ff] hover:bg-[#84c8fb] px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105">
                BOOK A DEMO →
              </button>
            </div>
          </div>
        </div>
      ))}

{/* Previous Button */}
<button
  onClick={(e) => {
    e.stopPropagation();
    prevSlide();
  }}
  onMouseDown={(e) => e.stopPropagation()}
  className="absolute left-10 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:scale-110 transition"
>
  <ChevronLeft size={24} />
</button>

{/* Next Button */}
<button
  onClick={(e) => {
    e.stopPropagation();
    nextSlide();
  }}
  onMouseDown={(e) => e.stopPropagation()}
  className="absolute right-10 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:scale-110 transition"
>
  <ChevronRight size={24} />
</button>

      {/* Dots */}
      <div className="absolute bottom-36 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "w-8 bg-white"
                : "w-3 bg-white/50"
            }`}
          />
        ))}
      </div>


      {/* Experience Section */}
<div
  ref={statsRef}
  className="experience-section absolute bottom-[-110px] left-1/2 -translate-x-1/2 z-30 w-[95%] max-w-[1100px]"
>
  <div className="stats-box rounded-xl shadow-2xl px-10 py-8">

    <div className="experience-wrapper">

      {/* Left Text */}
      <div className="experience-text max-w-[60%]">

        <h3 className="text-3xl font-semibold">
          Our Experience
        </h3>

        <p className="mt-3 text-sm leading-relaxed">
          With 29+ years of expertise and 2000+ enterprise product
          releases, we deliver innovative digital solutions trusted
          worldwide. Our 90% repeat business reflects our
          commitment to quality, innovation, and long-term client
          success.
        </p>

      </div>

      {/* Stats */}
      <div className="stats-wrapper">

        <div className="text-center">
          <h4 className="text-4xl font-bold">
            {startCount && (
  <CountUp end={29} duration={2.5} suffix="+" />
)}
          </h4>

          <p className="text-sm mt-2">
            Years Of Experience
          </p>
        </div>

        <div className="text-center">
          <h4 className="text-4xl font-bold">
            {startCount && (
  <CountUp end={90} duration={2.5} suffix="%" />
)}
          </h4>

          <p className="text-sm mt-2">
            Repeat Business Worldwide
          </p>
        </div>

        <div className="text-center">
          <h4 className="text-4xl font-bold">
            {startCount && (
  <>
    Level <CountUp end={5} duration={2} />
  </>
)}
          </h4>

          <p className="text-sm mt-2">
            CMMI V3.0 SVC + SEC + SPM + PPL Appraised
          </p>
        </div>

        <div className="text-center">
          <h4 className="text-4xl font-bold">
            {startCount && (
  <CountUp end={2000} duration={3} suffix="+" />
)}
          </h4>

          <p className="text-sm mt-2">
            Enterprise Applications and Product Releases
          </p>
        </div>

      </div>

    </div>

  </div>

</div>


    </section>
    
  );
}