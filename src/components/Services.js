import service1 from "../assets/images/services-img-1.jpg";
import service2 from "../assets/images/services-img-2.jpg";
import service3 from "../assets/images/services-img-3.jpg";
import service4 from "../assets/images/services-img-4.jpg";
import service5 from "../assets/images/services-img-5.jpg";
import service6 from "../assets/images/services-img-6.jpg";


const services = [
  {
    title: "AI & Automation",
    image: service1,
  },
  {
    title: "Digital Solutions",
    image: service2,
  },
  {
    title: "Data Analytics",
    image: service3,
  },
  {
    title: "Cloud Engineering",
    image: service4,
  },
  {
    title: "UI/UX & Graphic Design",
    image: service5,
  },
  {
    title: "SEO Optimization",
    image: service6,
  },
];



export default function Services() {
  return (
    <section
  className="py-28 services-section"
  style={{
    background:
      "linear-gradient(180deg, #a8dbfd 0%, #c8eaff 35%, #eaf7ff 65%, #ffffff 100%)",
  }}
>

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-5xl font-bold mt-4 services-subtext">
            Delivering cutting-edge IT services and transformative digital solutions for
a smarter, connected future.
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600">
            Innovative technology services that accelerate growth
            and transform businesses.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {services.map((service, index) => (
            <div
              key={index}
              className="sigma-services-card bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
            >

              <img
  src={service.image.src}
  alt={service.title}
  className="w-full h-60 object-cover"
/>

              <div className="p-6">

                <h3 className="text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="text-gray-600 mt-4">
                  Modern solutions engineered for
                  performance, scalability and growth.
                </p>

                <button className="mt-6 text-sky-500 font-semibold">
                  Learn More →
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}