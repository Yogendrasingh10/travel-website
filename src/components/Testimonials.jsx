export default function Testimonials() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-14">
          What Our Clients Say
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-gray-50 p-8 rounded-3xl shadow-md"
            >
              <p className="text-gray-600 mb-6">
                Amazing experience! Highly recommended.
              </p>

              <h4 className="font-bold text-lg">
                Happy Traveler
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}