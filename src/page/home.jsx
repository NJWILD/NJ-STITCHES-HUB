import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration (ms)
      once: false, // whether animation should happen only once
      offset: 100, // offset from the bottom before triggering
    });
    AOS.refresh();
  }, []);
  const images = [
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1148",
    "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  ];

  const [current, setCurrent] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col ">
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
            "url('https://images.unsplash.com/photo-1628565663674-de1c8161d72c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687')",
          minHeight: "100vh",
        }}
      >
        {/* Overlay for darker text visibility */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-white max-w-2xl" data-aos="fade-up">
          <h1 className="text-4xl md:text-7xl  font-bold font-montserratAlt mb-4 leading-tight">
            Discover True{" "}
            <span className="text-[#DEB887]">Personalization</span>
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Step into a world of creativity and confidence. Designed for those
            who dare to stand out.
          </p>
          <button className=" animate-bounce bg-[#DEB887] text-white px-8 py-3 rounded-full font-semibold hover:bg-yellow-700 transition duration-300 cursor-pointer">
            <Link to="/blog">Explore Now</Link>
          </button>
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
            data-aos="zoom-in"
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
        </div>
      </section>

      {/*History Section */}

      <section className="min-h-screen  bg-[#121212] ">
        <div className="flex flex-row flex-wrap justify-center mt-30">
          <div className="md:relative md:top-8 md:z-10 " data-aos="fade-up">
            <img
              src="/history-1.jpg"
              alt=""
              className="w-[600px] h-[500px] object-cover "
            />
          </div>
          <div>
            <h1
              className="z-10 animate-pulse font-bold  text-gray-900 md:text-[100px] text-6xl sm:text-5xl text-center "
              data-aos="fade-up"
            >
              HISTORY
            </h1>
            <div
              className="bg-white md:w-150 p-10 md:p-25 md:relative  md:right-14 md:bottom-10  relative bottom-4"
              data-aos="fade-up"
            >
              <h1 className="text-6xl text-gray-800 font-bold ">Our History</h1>
              <br />
              <br />
              <p className="text-gray-800 md:text-[15px] text-[15px] font-poppins ">
                Duis aute irure dolor inasfa reprehenderit in voluptate velit
                esse cillum reeut cupidatatfugiat nulla pariatur. Excepteur
                sintxsdfas occaecat, cupidatat non proidente sunt in culpa qui
                officia deserunt, mollit anim id est laborum. Sedut des
                perspiciatis unde omnis iste.
              </p>
              <br />
              <button className=" animate-pulse bg-[#DEB887] text-white px-8 py-3 font-semibold hover:bg-yellow-700 transition duration-300 cursor-pointer">
                About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/**Client Feedback  Section */}
      <section className="w-full   bg-[#121212]">
        <div className="text-center mt-40">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl text-white font-monteCarlo font-extralight"
            data-aos="zoom-in"
          >
            Client Feedback
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#DEB887] mt-6 leading-tight font-montserrat">
            Our Work For Clients
          </h1>
        </div>
        <div
          className=" flex items-center justify-center mt-20"
          data-aos="slide-up"
        >
          <div className="relative w-5xl max-w-7xl overflow-hidden  shadow-lg">
            {/* Wrapper for all images */}
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`slide-${index}`}
                  className="w-full h-[500px] object-cover shrink-0 "
                />
              ))}
            </div>

            {/* Left Button */}
            <button
              onClick={() =>
                setCurrent((current - 1 + images.length) % images.length)
              }
              className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/70 transition"
            >
              &#8592;
            </button>

            {/* Right Button */}
            <button
              onClick={() => setCurrent((current + 1) % images.length)}
              className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/70 transition"
            >
              &#8594;
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index === current ? "bg-white" : "bg-gray-500"
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/**Location Section */}

      <section className="min-h-screen  bg-[#121212] ">
        <div className="flex justify-center flex-wrap gap-10 mt-40 ml-10 mr-10">
          <div className="text-center mt-15" data-aos="flip-up">
            <h1 className="text-3xl sm:text-4xl md:text-5xl text-white font-monteCarlo font-extralight">
              Our Location
            </h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#DEB887] mt-6 leading-tight font-montserrat ">
              Visit Our Tailor
            </h1>
            <br />
            <p className="text-amber-50 text-lg font-serif">
              71 Madison Ave 10013 New York, 914-309701, 914-329211,
              <br />
              reservations@laurent.com, office@laurent.com
            </p>
            <br />
            <br />
            <p className="text-amber-50 text-lg font-roboto-slab">
              Opening hours :
            </p>
            <br />
            <p className="text-amber-50 text-lg font-roboto-slab">
              Mon – Thu: 10.00 am – 01:00 am
            </p>
            <br />
            <p className="text-amber-50 text-lg font-roboto-slab">
              Fri – Sun: 10:00 am – 02:00 am
            </p>
          </div>
          <div className="relative" data-aos="slide-up">
            <img
              src="https://images.unsplash.com/photo-1676278746104-a31a9ab267d9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fHRhaWxvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
              alt=""
              className="w-[600px] h-[500px] object-cover"
            />
            <div className="md:pl-30 md:pr-30 md:pt-20 md:pb-10 p-15 absolute bottom-15 md:left-25 md:right-20 left-0 right-0 bg-black/40">
              <h1 className=" flex justify-center text-5xl text-amber-50 font-serif text-center">
                10% Off
              </h1>
              <button className="rounded-full  animate-bounce bg-[#DEB887] text-white px-17 py-3 font-semibold hover:bg-yellow-700 transition duration-300 cursor-pointer mt-10">
                Get Offer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/** Testimonial Section */}
      <section className="min-h-screen bg-[#121212] flex items-center justify-center px-6 md:px-16 py-20">
        <div className="w-full max-w-5xl text-center">
          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl md:text-7xl text-[#DEB887]/20 font-serif mb-8"
            data-aos="slide-up"
          >
            TESTIMONIAL
          </h1>

          {/* Testimonial Box */}
          <div
            data-aos="slide-up"
            className="border-2 border-[#DEB887]/30 bg-[#121212] p-6 sm:p-10 md:p-12 rounded-3xl relative mx-auto"
          >
            {/* Emoji */}
            <span className="animate-bounce text-3xl sm:text-4xl md:text-5xl flex justify-center mb-6 md:mb-10">
              🥂
            </span>

            {/* Quote */}
            <p className="text-amber-50 text-lg sm:text-xl md:text-3xl font-extralight font-monteCarlo leading-relaxed sm:leading-snug md:leading-tight">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis
              voluptatem sit molestiae itaque ipsam, aperiam nisi incidunt fuga
              quam minima. Ratione tempore ipsam odit consectetur magnam
              maiores, quaerat voluptas itaque.
            </p>
          </div>
        </div>
      </section>

      {/**Footer */}
      <footer className="flex flex-col md:flex-row bg-[#121212] text-white">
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

          <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-20 flex-wrap">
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

export default Home;
