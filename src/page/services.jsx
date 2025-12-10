import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
function Services() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: false, // whether animation should happen only once
      offset: 100,
    });
    AOS.refresh(); // refresh after init (important for React Router)
  }, []);
  return (
    <div className=" bg-[#121212] min-h-screen flex flex-col ">
      <nav className="flex items-center justify-between px-6 md:px-10 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-4xl font-extralight font-monteCarlo text-gray-800 ">
          Menz <span className="text-[#DEB887] font-monteCarlo">Design</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li className="hover:text-yellow-600 cursor-pointer">
            <Link to="/">Home</Link>
          </li>

          <li className="hover:text-yellow-600 cursor-pointer">
            <Link to="/services">Services</Link>
          </li>

          <li className="hover:text-yellow-600 cursor-pointer">
            <Link to="/history">History</Link>
          </li>
          <li className="hover:text-yellow-600 cursor-pointer">
            <Link to="/gallery">Gallery</Link>
          </li>
          <li className="hover:text-yellow-600 cursor-pointer">
            <Link to="/blog">Blog</Link>
          </li>
          <li className="hover:text-yellow-600 cursor-pointer">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 text-3xl focus:outline-none"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 bg-white shadow-lg z-40 transform transition-transform duration-500 ease-in-out ${
          isMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col items-center mt-20 space-y-8 text-gray-800 font-medium text-xl">
          <Link onClick={() => setIsMenuOpen(false)} to="/">
            Home
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/services">
            Services
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/history">
            History
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/gallery">
            Gallery
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/blog">
            Blog
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/contact">
            Contact
          </Link>
        </div>
      </div>

      {/* Overlay when menu is open */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 transition-opacity duration-500"
        ></div>
      )}

      {/* 👗 Hero Section  */}
      <section
        className="flex flex-col items-center justify-center text-center px-6 md:px-20 flex-1 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1682147335343-94bbc53e6792?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170')",
          minHeight: "100vh",
        }}
      >
        {/* Overlay for darker text visibility */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-white max-w-2xl" data-aos="fade-up">
          <h1 className="text-4xl md:text-7xl font-bold font-montserratAlt mb-4 leading-tight">
            Our <span className="text-[#DEB887]">Services</span>
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Various Services We Offer To Our Clients.
          </p>
        </div>
      </section>
      {/**Feature Section*/}
      <section className="min-h-screen bg-[#121212] py-20 px-6 md:px-16">
        {/* Section Titles */}
        <div className="mt-10 text-center">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl text-white font-monteCarlo font-extralight"
            data-aos="zoom-in"
          >
            What We Offer
          </h1>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#DEB887] mt-6 leading-tight font-montserrat"
            data-aos="fade-up"
          >
            What We Offer For Clients
          </h1>
        </div>

        {/* Feature Cards */}
        <div className="flex flex-wrap justify-center items-stretch gap-10 md:gap-16 mt-25">
          {/* Card 1 */}
          <div
            className="bg-white p-8 sm:p-10 rounded-3xl max-w-sm md:max-w-md flex flex-col hover:-translate-y-2.5 transition-all duration-300 ease-in-out"
            data-aos="zoom-in"
          >
            <img
              src="https://images.unsplash.com/photo-1718184021018-d2158af6b321?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"
              alt="Perfect Body Measurements"
              className="w-full h-64 object-cover rounded-3xl transform transition-transform duration-500 hover:scale-95"
            />
            <h1 className="text-2xl sm:text-3xl text-black font-bold mt-6 ">
              Perfect Body Measurements
            </h1>
            <p className="text-base sm:text-lg text-gray-700 font-light mt-4 leading-relaxed">
              Aorem Epsum Solor sit amet, consectetur adipiscing elited dsfo
              eiusmod tecsmpor
            </p>
            <label className="text-[#DEB887] text-4xl sm:text-5xl mt-4">
              →
            </label>
          </div>

          {/* Card 2 */}
          <div
            className="bg-white p-8 sm:p-10 rounded-3xl max-w-sm md:max-w-md flex flex-col hover:-translate-y-2.5 transition-all duration-300 ease-in-out"
            data-aos="zoom-in"
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1670871853656-54e9686df5eb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHRhaWxvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
              alt="Premium Style Cutting-Out"
              className="w-full h-64 object-cover rounded-3xl transform transition-transform duration-500 hover:scale-95"
            />
            <h1 className="text-2xl sm:text-3xl text-black font-bold mt-6 text-center">
              Premium Style Cutting-Out
            </h1>
            <p className="text-base sm:text-lg text-gray-700 font-light mt-4 leading-relaxed">
              Aorem Epsum Solor sit amet, consectetur adipiscing elited dsfo
              eiusmod tecsmpor
            </p>
            <label className="text-[#DEB887] text-4xl sm:text-5xl mt-4">
              →
            </label>
          </div>

          {/* Card 3 */}
          <div
            className="bg-white p-8 sm:p-10 rounded-3xl max-w-sm md:max-w-md flex flex-col hover:-translate-y-2.5 transition-all duration-300 ease-in-out"
            data-aos="slide-up"
          >
            <img
              src="https://images.unsplash.com/photo-1673201229733-69d19c5c4a87?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt="Restoration With Sincerity"
              className="w-full h-64 object-cover rounded-3xl transform transition-transform duration-500 hover:scale-95"
            />
            <h1 className="text-2xl sm:text-3xl text-black font-bold mt-6">
              Restoration With Sincerity
            </h1>
            <p className="text-base sm:text-lg text-gray-700 font-light mt-4 leading-relaxed">
              Aorem Epsum Solor sit amet, consectetur adipiscing elited dsfo
              eiusmod tecsmpor
            </p>
            <label className="text-[#DEB887] text-4xl sm:text-5xl mt-4">
              →
            </label>
          </div>
          {/* Card 4 */}
          <div
            className="bg-white p-8 sm:p-10 rounded-3xl max-w-sm md:max-w-md flex flex-col hover:-translate-y-2.5 transition-all duration-300 ease-in-out"
            data-aos="slide-up"
          >
            <img
              src="https://images.unsplash.com/photo-1497997092403-f091fcf5b6c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dGFpbG9yfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
              alt="Perfect Cuts For Clients"
              className="w-full h-64 object-cover rounded-3xl transform transition-transform duration-500 hover:scale-95"
            />
            <h1 className="text-2xl sm:text-3xl text-black font-bold mt-6  text-center">
              Perfect Cuts For Our Clients
            </h1>
            <p className="text-base sm:text-lg text-gray-700 font-light mt-4 leading-relaxed">
              Aorem Epsum Solor sit amet, consectetur adipiscing elited dsfo
              eiusmod tecsmpor
            </p>
            <label className="text-[#DEB887] text-4xl sm:text-5xl mt-4">
              →
            </label>
          </div>
          {/* Card 5 */}
          <div
            className="bg-white p-8 sm:p-10 rounded-3xl max-w-sm md:max-w-md flex flex-col hover:-translate-y-2.5 transition-all duration-300 ease-in-out"
            data-aos="slide-up"
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1683129663272-6a157e9c493c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dGFpbG9yfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
              alt="Good Spacing"
              className="w-full h-64 object-cover rounded-3xl transform transition-transform duration-500 hover:scale-95"
            />
            <h1 className="text-2xl sm:text-3xl text-black font-bold mt-6">
              Good Spacing Matters
            </h1>
            <p className="text-base sm:text-lg text-gray-700 font-light mt-4 leading-relaxed">
              Aorem Epsum Solor sit amet, consectetur adipiscing elited dsfo
              eiusmod tecsmpor
            </p>
            <label className="text-[#DEB887] text-4xl sm:text-5xl mt-4">
              →
            </label>
          </div>
        </div>
      </section>

      {/**Footer */}
      <footer className="flex flex-col md:flex-row bg-[#121212] text-white mt-20 flex-wrap">
        {/* Left Side Image */}
        <div className="w-full md:w-[40%] h-[400px] md:h-auto">
          <img
            src="https://images.unsplash.com/photo-1676278746071-cd54ce97bf16?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
            alt="Footer Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side Content */}
        <div className="bg-[#DEB887] text-white flex flex-col justify-center px-8 md:px-16 py-16 md:w-[60%] w-full">
          <h1 className="text-3xl md:text-6xl font-montserrat mb-10 md:mb-20">
            The joy of dressing is an art
          </h1>

          <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-20">
            {/* Contact Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-montserratAlt mb-3">
                Contact
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                71 Madison Ave 10013 New York, <br />
                914-309701, 914-329211 <br />
                reservations@laurent.com <br />
                office@laurent.com
              </p>
            </div>

            {/* Links Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-montserratAlt mb-3">
                Links
              </h2>
              <ul className="space-y-2 text-base md:text-lg">
                <li className="hover:text-[#121212] cursor-pointer">Home</li>
                <li className="hover:text-[#121212] cursor-pointer">About</li>
                <li className="hover:text-[#121212] cursor-pointer">History</li>
                <li className="hover:text-[#121212] cursor-pointer">Contact</li>
              </ul>
            </div>

            {/* Social Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-montserratAlt mb-3">
                Social
              </h2>
              <ul className="space-y-2 text-base md:text-lg">
                <li className="hover:text-[#121212] cursor-pointer">
                  Facebook
                </li>
                <li className="hover:text-[#121212] cursor-pointer">
                  Instagram
                </li>
                <li className="hover:text-[#121212] cursor-pointer">Twitter</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Services;
