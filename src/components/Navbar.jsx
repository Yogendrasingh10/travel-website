export default function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          TravelXplore
        </h1>

        <nav className="hidden md:flex gap-8 font-medium">
          <a href="#home">Home</a>
          <a href="#packages">Packages</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-xl">
          Book Now
        </button>
      </div>
    </header>
  );
}