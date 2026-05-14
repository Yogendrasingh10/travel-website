export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      <img
        src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop"
        alt="Travel"
        className="rounded-3xl shadow-xl"
      />

      <div>
        <h3 className="text-4xl font-bold mb-6">
          Your Trusted Travel Partner
        </h3>

        <p className="text-gray-600 text-lg leading-8 mb-6">
          We provide premium travel experiences with affordable packages.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl">
          Learn More
        </button>
      </div>
    </section>
  );
}