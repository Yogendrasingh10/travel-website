export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-blue-600 py-20 px-6 text-white"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-4">
          Plan Your Next Journey
        </h3>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-xl text-gray-900"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="p-4 rounded-xl text-gray-900"
          />

          <button className="bg-black rounded-xl font-semibold text-lg">
            Submit
          </button>
        </div>
      </div>
    </section>
  );
}