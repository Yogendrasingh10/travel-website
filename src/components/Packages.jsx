const packages = [
  {
    title: "Manali Adventure",
    days: "5 Days / 4 Nights",
    price: "₹14,999",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Goa Beach Holiday",
    days: "4 Days / 3 Nights",
    price: "₹11,499",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Dubai Luxury Tour",
    days: "6 Days / 5 Nights",
    price: "₹54,999",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Packages() {
  return (
    <section id="packages" className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold">
            Popular Packages
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-3xl overflow-hidden shadow-lg"
            >
              <img
                src={pkg.image}
                alt={pkg.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h4 className="text-2xl font-bold mb-2">
                  {pkg.title}
                </h4>

                <p className="text-gray-500 mb-4">
                  {pkg.days}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {pkg.price}
                  </span>

                  <button className="bg-blue-600 text-white px-5 py-2 rounded-xl">
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}