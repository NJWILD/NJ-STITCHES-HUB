import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

function Blog() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: false, // whether animation should happen only once
      offset: 100,
    });
    AOS.refresh();
  }, []);
  return (
    <div className=" bg-white min-h-screen flex flex-col ">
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
        <div className="md:hidden ">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 text-3xl focus:outline-none"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* == MOBILE MENU == */}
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
            "url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169')",
          minHeight: "100vh",
        }}
      >
        {/* Overlay for darker text visibility */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-white max-w-2xl" data-aos="fade-up">
          <h1 className="text-4xl md:text-7xl font-bold font-montserratAlt mb-4 leading-tight">
            Our <span className="text-[#DEB887]">Blog</span>
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Explore Our Blog and its latest hits.
          </p>
        </div>
      </section>

      {/**Blog Section */}

      <section className="min-h-screen  bg-white flex flex-wrap justify-around mt-30">
        <div className="flex flex-col">
          <div className="bg-stone-50 md:w-2xl w-85" data-aos="fade-up">
            <img
              src="https://plus.unsplash.com/premium_photo-1727173974069-42a24f663793?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Google inks pact for new 35-storey office
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <br />
          <br />
          <div className="bg-stone-50  md:w-2xl w-85" data-aos="slide-up">
            <img
              src="https://images.unsplash.com/photo-1484446991649-77f7fbd73f1f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Google inks pact for new 35-storey office
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <div className="bg-stone-50  md:w-2xl w-85 mt-8" data-aos="slide-up">
            <img
              src="https://images.unsplash.com/photo-1445307806294-bff7f67ff225?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1174"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Google inks pact for new 35-storey office
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <div className="bg-stone-50  md:w-2xl w-85 mt-8" data-aos="fade-up">
            <img
              src="https://images.unsplash.com/photo-1521335751419-603f61523713?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1026"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Google inks pact for new 35-storey office
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <div className="bg-stone-50  md:w-2xl w-85 mt-8" data-aos="slide-up">
            <img
              src="https://images.unsplash.com/photo-1519748771451-a94c596fad67?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Google inks pact for new 35-storey office
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
        </div>

        <div className="flex flex-col">
          <div
            className="bg-stone-50 p-5 mt-7 md:w-full w-85"
            data-aos="slide-up"
          >
            <div className="relative">
              <input
                type="search"
                className="border border-[#DEB887] outline-0  w-70 h-13"
                placeholder="  Search Keyword"
              />
            </div>
            <button
              className="p-10 px-26 py-3 border border-[#DEB887] mt-3 font-montserratAlt 
            text-[#DEB887] hover:bg-[#DEB887] hover:text-white cursor-pointer transition-all ease-in-out duration-300"
            >
              SEARCH
            </button>
          </div>
          <div
            className="bg-stone-50 p-8 mt-9 md:w-full w-85"
            data-aos="fade-up"
          >
            <h1 className="text-xl text-gray-800">Category</h1>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300 hover:text-[#DEB887] mt-4">
              Resaurant food (37)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Travel news (10)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Modern technology (03)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Product (11)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              {" "}
              Inspiration (21)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Health Care (20)
            </p>
          </div>
          <div
            className="bg-stone-50 mt-8 p-5 md:w-full w-85"
            data-aos="slide-up"
          >
            <h1 className="text-xl text-gray-800">Recent Post</h1>
            <div className="mt-12 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_1.png"
                alt="post-1.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                From life was you fish...
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-40">
                2 days ago
              </p>
            </div>
            <div className="mt-4 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_2.png"
                alt="post-2.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                The Amazing Hubble
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-36">
                2 Hours ago
              </p>
            </div>
            <div className="mt-4 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_3.png"
                alt="post-3.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                Astronomy Or Astrology
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-43">
                3 Hours ago
              </p>
            </div>
            <div className="mt-4 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_4.png"
                alt="post-4.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                Asteroids telescope
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-33">
                1 Hour ago
              </p>
            </div>
          </div>
          <div
            className="bg-stone-50 mt-8 p-4 md:w-full w-85"
            data-aos="fade-up"
          >
            <h1 className="text-xl text-gray-800">Tag Clouds</h1>
            <div className="mt-5 ml-5 mb-5">
              <button className="p-1 px-1 py-1 border">Project</button>
              <button className="p-1 px-1 py-1 border ml-2">Love</button>
              <button className="p-1 px-1 py-1 border ml-2">Technology</button>
              <br />
              <button className="p-1 px-1 py-1 border mt-2">Travel</button>
              <button className="p-1 px-1 py-1 border r mt-2 ml-2">
                Restaurant
              </button>
              <button className="p-1 px-1 py-1 border  mt-2 ml-2">
                Lifestyle
              </button>
              <br />
              <button className="p-1 px-1 py-1 border  mt-2">Design</button>
              <button className="p-1 px-1 py-1 border mt-2 ml-2">
                Illustration
              </button>
            </div>
          </div>
          <div
            className="bg-stone-50 mt-8 p-4 md:w-full w-85"
            data-aos="fade-in"
          >
            <h1 className="text-xl text-gray-800">Instagram Feeds</h1>
            <div className="mt-5 flex justify-evenly">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_6.png"
                alt="post-6.png"
                className="md:w-20 w-15 object-cover"
              />{" "}
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_8.png"
                alt="post-7.png"
                className="md:w-20 w-15 object-cover"
              />{" "}
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_9.png"
                alt="post-8.png"
                className="md:w-20 w-15 object-cover"
              />{" "}
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_5.png"
                alt="post-9.png"
                className="md:w-20 w-15 object-cover"
              />
            </div>
          </div>
          <div
            className="bg-stone-50 p-8 mt-8 md:w-full w-85"
            data-aos="fade-in"
          >
            <h1 className="text-gray-800 text-xl">Newsletter</h1>
            <br />
            <div className="relative">
              <input
                type="search"
                className="border border-[#DEB887] outline-0  w-70 h-13"
                placeholder=" Enter Email"
              />
            </div>
            <button
              className="p-10 px-23 py-3 border border-[#DEB887] mt-3 font-montserratAlt 
            text-[#DEB887] hover:bg-[#DEB887] hover:text-white cursor-pointer transition-all ease-in-out duration-300"
            >
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>
      {/**Footer */}
      <footer className="flex flex-col md:flex-row bg-[#121212] text-white flex-wrap">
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

export default Blog;
