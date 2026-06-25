"use client";

import client1 from "../assets/images/client1.png";
import client2 from "../assets/images/client2.png";
import client3 from "../assets/images/client3.webp";
import client4 from "../assets/images/client4.webp";
import client5 from "../assets/images/client5.webp";
import client6 from "../assets/images/client6.webp";
import client7 from "../assets/images/client7.webp";
import client8 from "../assets/images/client8.webp";
import client9 from "../assets/images/client9.webp";
import client10 from "../assets/images/client10.webp";
import client11 from "../assets/images/client11.webp";
import client12 from "../assets/images/client12.webp";
import client13 from "../assets/images/client13.webp";
import client14 from "../assets/images/client14.webp";
import client15 from "../assets/images/client15.webp";
import client16 from "../assets/images/client16.webp";
import client17 from "../assets/images/client17.webp";
import client18 from "../assets/images/client18.webp";
import client19 from "../assets/images/client19.webp";
import client20 from "../assets/images/client20.png";





const clients_row_1 = [
  client1,
  client2,
  client3,
  client4,
  client5,
  client6,
  client7,
  client8,
  client9,
  client10,
];


const clients_row_2 = [
  client11,
  client12,
  client13,
  client14,
  client15,
  client16,
  client17,
  client18,
  client19,
  client20,
];



export default function Clients() {
  return (
    <section className="our-clients-section max-w-7xl mx-auto px-6 overflow-hidden">
        <h2 className="our-clients-heading">Our Clients</h2>
        <div className="our-clients-text-wrapper">
        <p>Trusted by businesses that value innovation, quality, and measurable results.</p>
        <p>We build lasting partnerships by delivering reliable digital solutions tailored to unique business goals.</p>
        <p>Our clients success drives everything we create, improve, and achieve.</p>
        </div>

        <div className="slider-container client-slider-container">

          <div className="slider-track">

            {[...clients_row_1, ...clients_row_1].map((client, index) => (
              <div key={index} className="client-item">
                <img
                  src={client.src}
                  alt="clients_row_1"
                  className="h-16 object-contain"
                />
              </div>
            ))}

          </div>


           <div className="slider-track-2">

            {[...clients_row_2, ...clients_row_2].map((client, index) => (
              <div key={index} className="client-item">
                <img
                  src={client.src}
                  alt="clients_row_2"
                  className="h-16 object-contain"
                />
              </div>
            ))}

          </div>



        </div>
    </section>
  );
}