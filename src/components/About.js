import aboutIllustration from "../assets/images/about-illustration.jpg";
import ideasImg from "../assets/images/transforming-ideas.png";
import { CheckCircle2 , Phone , ArrowUpRight } from "lucide-react";
import SigmaLogo from "../assets/icons/sigma logo 1.png";

export default function About() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>

            {/* Small Heading */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 flex items-center justify-center text-white">
                <img
              src={SigmaLogo.src}
            />
              </div>

              <span className="text-3xl font-semibold">
                About Us
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="about-subtext leading-[1.2] font-bold text-[#17345f]">
              Empowering Businesses With Innovative Technology
              Solutions That Drive Growth And Digital Success
            </h2>

            {/* Description */}
            <p className="mt-8 text-[#444] text-[19px] leading-9">
              At Sigma Digitec, we transform ideas into powerful digital
              solutions that help businesses grow, adapt, and succeed in
              the digital age. Through innovation, creativity, and
              technology, we deliver impactful experiences that drive
              real results.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-6">

              {[
                "Custom Web And Mobile Applications Built For Growth.",
                "User-Focused Design That Enhances Customer Experience.",
                "Secure, High-Performance Solutions Using Modern Technologies.",
                "Committed To Delivering Measurable Results And Lasting Business Value.",
              ].map((item, index) => (
                <div key={index} className="flex gap-4 items-start">

                  <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-white shrink-0">
                    <CheckCircle2 size={18} />
                  </div>

                  <p className="text-lg text-[#333]">
                    {item}
                  </p>

                </div>
              ))}

            </div>

            

          </div>

          {/* Right Illustration */}
          <div className="flex justify-center about-illustration-wrapper">

            <img
              src={aboutIllustration.src}
              alt="About Illustration"
              className="w-full max-w-[650px]"
            />

            {/* CTA */}
            <div className="flex items-center gap-8 mt-12">

              <button className="bg-[#0b3b75] hover:bg-[#072c58] transition text-white px-8 py-4 rounded-full">
                Know More
              </button>

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-[#0b3b75] text-white flex items-center justify-center">
                  <Phone size={18}/>
                </div>

                <span className="text-xl font-medium text-[#17345f]">
                  +91 95665 66699
                </span>

              </div>

            </div>


          </div>

        </div>

      </div>
      <div className="about-grid-wrapper">
        <div className="about-grid-wrapper-left">
            <div className="mission-wrapper">
                <h3>Our Mission</h3>
                <p>Empowering businesses with
innovative digital solutions that
drive growth and lasting success.</p>
            </div>
            <div className="vision-wrapper">
                <h3>Our Vision</h3>
                <p>Shaping a future where technology
enables every business to reach its
full potential.</p>
            </div>
            <div className="expertise-wrapper">
                <h3>Our Expertise</h3>
                <p>Delivering cutting edge solutions
in web development, design, and
digital transformation.</p>
            </div>
            <div className="why-choose-us-wrapper">
                <h3>Why Choose Us</h3>
                <p>We combine creativity, technology,
and strategic thinking to deliver
impactful results that matter.</p>
            </div>
        </div>
        <div className="about-grid-wrapper-right">
            <div className="innovation-wrapper">
                <h3>Building the Future Through Innovation</h3>
                <p>We combine technology, creativity, and strategic thinking
to deliver impactful digital solutions that help businesses
grow, adapt, and succeed in an ever-evolving digital
world.</p>
            </div>
            <div className="about-talk-btn">
                <button className="flex items-center gap-4 bg-[#002B5C] text-white pl-8 pr-2 py-2 rounded-full hover:bg-[#003b7a] transition-all duration-300">
  <span className="text-lg font-medium">lets Talk</span>

  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
    <ArrowUpRight size={20} className="text-[#002B5C]" />
  </div>
</button>
            </div>
        </div>
      </div>
      <div
  className="about-bottom-banner"
>
  <div className="about-bottom-content">

    <div className="about-bottom-left">
      <h2>
        Transforming ideas into powerful digital
        experiences for modern brands.
      </h2>

      <p>
        Explore innovative solutions designed to elevate
        your digital presence.
      </p>

      <a href="#">
        Explore sigma →
      </a>
    </div>

    <div className="about-bottom-right">
      <img
        src={ideasImg.src}
        alt="Digital Innovation"
      />
    </div>

  </div>
</div>
    </section>
  );
}