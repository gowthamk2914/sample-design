import successImg from "../assets/images/success-image.png";
import { ArrowUpRight } from "lucide-react";

export default function SuccessAchievement() {
  return (
    <section className="success-section max-w-7xl mx-auto px-6">


      <div className="success-container">

        <div className="success-content">

          <h2>Success And Achievement</h2>

          <p>
            Our success is built on innovation, trust, and delivering impactful digital
experiences that drive real growth. We continuously strive to exceed
expectations by creating solutions that inspire progress, strengthen
brands, and unlock new opportunities.We measure success through the
success of our clients, building long term partnerships based on results
and trust. By combining creativity with technology, we deliver solutions
that create lasting value and meaningful impact. Our commitment to
excellence, innovation, and continuous improvement helps businesses
stay ahead in a rapidly evolving digital landscape. Driven by innovation,
powered by expertise, and strengthened by trust, we take pride in
delivering impactful digital solutions that create real business value.
Every milestone reflects our commitment to excellence, continuous
growth, and long term client success.
          </p>

          <button className="success-btn">
            <span>Learn More</span>

            <div className="success-btn-icon">
              <ArrowUpRight size={18} />
            </div>
          </button>

        </div>

        <div className="success-image">
          <img
            src={successImg.src}
            alt="Success"
          />
        </div>

      </div>

    </section>
  );
}