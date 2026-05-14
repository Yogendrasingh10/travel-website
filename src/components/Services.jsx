const services = [
  "Flight Booking",
  "Hotel Reservation",
  "Tour Packages",
  "24/7 Support",
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-14">
          Our Services
        </h3>

        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-md"
            >
              <div className="text-5xl mb-4">✈️</div>

              <h4 className="text-xl font-semibold">
                {service}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}