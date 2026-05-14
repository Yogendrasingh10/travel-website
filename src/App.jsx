// export default function TourTravelWebsite() {
//   const packages = [
//     {
//       title: "Manali Adventure",
//       days: "5 Days / 4 Nights",
//       price: "₹14,999",
//       image:
//         "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
//     },
//     {
//       title: "Goa Beach Holiday",
//       days: "4 Days / 3 Nights",
//       price: "₹11,499",
//       image:
//         "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
//     },
//     {
//       title: "Dubai Luxury Tour",
//       days: "6 Days / 5 Nights",
//       price: "₹54,999",
//       image:
//         "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
//     },
//   ];

//   const services = [
//     "Flight Booking",
//     "Hotel Reservation",
//     "Custom Tour Packages",
//     "24/7 Customer Support",
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-800">
//       {/* Navbar */}
//       <header className="bg-white shadow-md sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-blue-600">
//             TravelXplore
//           </h1>

//           <nav className="hidden md:flex gap-8 font-medium">
//             <a href="#home" className="hover:text-blue-600 transition">
//               Home
//             </a>
//             <a href="#packages" className="hover:text-blue-600 transition">
//               Packages
//             </a>
//             <a href="#services" className="hover:text-blue-600 transition">
//               Services
//             </a>
//             <a href="#contact" className="hover:text-blue-600 transition">
//               Contact
//             </a>
//           </nav>

//           <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition">
//             Book Now
//           </button>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="relative h-[90vh] flex items-center justify-center text-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/50"></div>

//         <div className="relative z-10 max-w-3xl px-6 text-white">
//           <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
//             Explore The World With Us
//           </h2>
//           <p className="text-lg md:text-xl mb-8 text-gray-200">
//             Discover amazing destinations, affordable packages, and unforgettable experiences.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-2xl text-lg font-semibold transition">
//               Explore Packages
//             </button>
//             <button className="bg-white text-gray-900 hover:bg-gray-200 px-8 py-3 rounded-2xl text-lg font-semibold transition">
//               Contact Us
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
//         <div>
//           <img
//             src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop"
//             alt="Travel"
//             className="rounded-3xl shadow-xl"
//           />
//         </div>

//         <div>
//           <h3 className="text-4xl font-bold mb-6">
//             Your Trusted Travel Partner
//           </h3>
//           <p className="text-gray-600 text-lg leading-8 mb-6">
//             We provide premium travel experiences with customized packages,
//             luxury stays, affordable pricing, and professional tour guidance.
//             Whether you want adventure, relaxation, or family vacations,
//             we have the perfect tour for you.
//           </p>

//           <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
//             Learn More
//           </button>
//         </div>
//       </section>

//       {/* Packages Section */}
//       <section id="packages" className="bg-white py-20 px-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-14">
//             <h3 className="text-4xl font-bold mb-4">Popular Packages</h3>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Choose from our best-selling travel destinations and enjoy your dream vacation.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {packages.map((pkg, index) => (
//               <div
//                 key={index}
//                 className="bg-gray-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
//               >
//                 <img
//                   src={pkg.image}
//                   alt={pkg.title}
//                   className="h-64 w-full object-cover"
//                 />

//                 <div className="p-6">
//                   <h4 className="text-2xl font-bold mb-2">{pkg.title}</h4>
//                   <p className="text-gray-500 mb-4">{pkg.days}</p>

//                   <div className="flex justify-between items-center">
//                     <span className="text-2xl font-bold text-blue-600">
//                       {pkg.price}
//                     </span>

//                     <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition">
//                       Book
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Services */}
//       <section id="services" className="py-20 px-6 bg-gray-100">
//         <div className="max-w-7xl mx-auto text-center">
//           <h3 className="text-4xl font-bold mb-4">Our Services</h3>
//           <p className="text-gray-600 mb-14">
//             We provide complete travel solutions for your convenience.
//           </p>

//           <div className="grid md:grid-cols-4 gap-8">
//             {services.map((service, index) => (
//               <div
//                 key={index}
//                 className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition"
//               >
//                 <div className="text-5xl mb-4">✈️</div>
//                 <h4 className="text-xl font-semibold">{service}</h4>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="bg-white py-20 px-6">
//         <div className="max-w-6xl mx-auto text-center">
//           <h3 className="text-4xl font-bold mb-4">
//             What Our Clients Say
//           </h3>

//           <div className="grid md:grid-cols-3 gap-8 mt-14">
//             {[1, 2, 3].map((item) => (
//               <div
//                 key={item}
//                 className="bg-gray-50 p-8 rounded-3xl shadow-md"
//               >
//                 <p className="text-gray-600 mb-6 leading-7">
//                   “Amazing experience! The tour was well organized and the
//                   hotels were excellent. Highly recommended.”
//                 </p>

//                 <h4 className="font-bold text-lg">Happy Traveler</h4>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="bg-blue-600 py-20 px-6 text-white">
//         <div className="max-w-5xl mx-auto text-center">
//           <h3 className="text-4xl font-bold mb-4">
//             Plan Your Next Journey Today
//           </h3>

//           <p className="text-lg text-blue-100 mb-10">
//             Contact us now and get the best travel deals for your dream destination.
//           </p>

//           <div className="grid md:grid-cols-3 gap-6 text-left">
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="p-4 rounded-xl text-gray-900 outline-none"
//             />

//             <input
//               type="email"
//               placeholder="Email Address"
//               className="p-4 rounded-xl text-gray-900 outline-none"
//             />

//             <button className="bg-black hover:bg-gray-900 rounded-xl font-semibold text-lg transition">
//               Submit
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-black text-gray-400 py-8 text-center">
//         <p>
//           © 2026 TravelXplore. All Rights Reserved.
//         </p>
//       </footer>
//     </div>
//   );
// }


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Packages from "./components/Packages";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Packages />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}