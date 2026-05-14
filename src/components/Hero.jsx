export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-white px-6">
        <h2 className="text-6xl font-bold mb-6">
          Explore The World
        </h2>

        <p className="text-xl mb-8">
          Discover amazing destinations with us
        </p>

        <button className="bg-blue-600 px-8 py-3 rounded-2xl">
          Explore Packages
        </button>
      </div>
    </section>
  );
}