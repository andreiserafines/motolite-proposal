import React, { useState, useEffect } from "react";
import { IoChatbubbleEllipsesSharp, IoTerminal } from "react-icons/io5";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { FaMobileButton, FaLocationDot } from "react-icons/fa6";
import { GiFullMotorcycleHelmet } from "react-icons/gi";
import { Star, Menu, icons } from "lucide-react";
import { IoRibbonSharp, IoCallSharp } from "react-icons/io5";
import { FaBolt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import motolitelogo from "./assets/motolitelogo.png";

export default function App() {
  const images = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    "https://images.unsplash.com/photo-1502877338535-766e1452684a",
    "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d",
  ];

  const [index, setIndex] = useState(0);

  const advantage = [
    {
      title: "Nationwide Coverage",
      desc: "No matter where you are in the Philippines, your Motolite warranty goes with you.",
    },
    {
      title: "Online Warranty",
      desc: "Register your warranty online thru the Motolite RES-Q app to know your battery warranty status.",
    },
    {
      title: "Trade-in Discount",
      desc: "Our team of highly trained and certified technicians are experts in automotive battery care, providing top-notch service and maintenance to keep your vehicle running smoothly.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000); // 4 seconds per image
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-[#F5F5F5] text-gray-900">
      <div className="fixed text-2xl right-4 bottom-4 z-50 rounded-full bg-[#FFD700] p-4 shadow-lg hover:bg-[#d1b308] transition-colors cursor-pointer">
        <IoChatbubbleEllipsesSharp />
      </div>

      {/* Navbar */}
      <nav className="bg-[#791212] px-6 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto py-4 flex justify-between items-center">
          <img
            src={motolitelogo}
            className="h-10 md:h-15"
            alt="Motolite Logo"
          />
          <ul className="hidden md:flex gap-8">
            <li>
              <a href="#home" className="hover:text-[#FFD700]">
                Home
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#FFD700]">
                Company
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#FFD700]">
                Service
              </a>
            </li>
            <li>
              <a href="#cars" className="hover:text-[#FFD700]">
                Batteries
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#FFD700]">
                Article
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#FFD700]">
                Careers
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#FFD700]">
                Hotlines
              </a>
            </li>
          </ul>
          <button className="hidden md:flex bg-[#FFD700] text-gray-800 cursor-pointer hover:shadow-2xl duration-300 px-4 py-3 text-sm rounded-md font-semibold">
            Inquire Now
          </button>

          <button className="md:hidden  px-3 py-2 rounded-lg font-semibold">
            <Menu />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative py-20 px-6 flex flex-col md:flex-row items-center gap-12 overflow-hidden bg-white"
      >
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-[#FFD701]/20 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#791212]/20 blur-3xl rounded-full"></div>
        </div>

        {/* Inner container for content alignment */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Power that <span className="text-[#FFD701]">Keeps You Going</span>
            </h2>
            <p className="text-gray-700 mb-6">
              Experience Motolite’s trusted performance — reliable power
              anytime, anywhere. Built for endurance, made for every journey.
            </p>

            <div className="flex justify-center md:justify-start">
              <button className="bg-[#791212] hover:bg-[#732d2d] hover:shadow-xl duration-300 cursor-pointer text-white px-6 py-3 rounded-md font-semibold shadow-md transition-all">
                Find Products
              </button>
              <button className="ml-4 bg-transparent border border-[#791212] hover:border-[#732d2d] hover:shadow-xl duration-300 cursor-pointer text-[#791212] hover:text-[#732d2d] px-6 py-3 rounded-md font-semibold shadow-md transition-all">
                Contact Us
              </button>
            </div>
          </div>

          {/* Carousel Image */}
          <div className="relative flex-1 w-full">
            <div className="relative aspect-[16/9] sm:aspect-[4/3] md:aspect-[16/9] rounded-2xl shadow-xl overflow-hidden">
              {images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Motolite Car"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                    i === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section id="services" className="bg-white py-16">
        <div className="max-w-7xl px-6 mx-auto text-center">
          <h3 className="text-3xl font-bold mb-10">
            Motolite <span className="text-[#722929]">Batteries</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1558981001-5864b3250a69?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
                name: "Motorcycle",
              },
              {
                img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
                name: "Automotive",
              },
              {
                img: "https://images.unsplash.com/photo-1720811559395-3ed8d1b16649?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
                name: "Heavy Commercial",
              },
            ].map((car, i) => (
              <div
                key={i}
                className="bg-[#F5F5F5] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 w-full group">
                  <img
                    src={car.img}
                    alt={car.name}
                    className="h-full w-full object-cover transition-transform duration-500"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-500"></div>

                  {/* Centered Name */}
                  <h4 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-semibold drop-shadow-lg tracking-wide text-center px-2">
                    {car.name}
                  </h4>
                </div>

                <div className="p-5">
                  {car.desc && (
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {car.desc}
                    </p>
                  )}
                  {/* View Products Button */}
                  <button className="bg-[#791212] hover:bg-[#732d2d] text-white text-sm px-4 py-3 rounded-md shadow-sm transition-all">
                    View Products
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantage */}
      <div className="max-w-7xl mx-auto flex px-6 flex-col my-16">
        <h3 className="text-3xl font-bold mb-10 text-center">
          The Motolite <span className="text-[#722929] ">Advantages</span>
        </h3>
        <div className="flex flex-col md:flex-row gap-8">
          {advantage.map((advantage, i) => (
            <div
              key={i}
              className="flex-1 bg-white p-6 rounded-xl shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
            >
              <div className="text-white ">
                <AiFillSafetyCertificate className="text-[#791212] text-5xl" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-center">
                  {advantage.title}
                </h4>
                <p className="text-gray-700 text-center">{advantage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="bg-white py-16">
        <div className="max-w-7xl px-6 mx-auto text-center">
          <h3 className="text-3xl font-bold mb-10">
            Motolite <span className="text-[#722929]">Services</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaMobileButton className="" />,
                title: "RES-Q",
                desc: "On-demand roadside assistance service in key cities throughout the Philippines via our mobile app.",
              },
              {
                icon: <GiFullMotorcycleHelmet className="" />,
                title: "Express Hatid",
                desc: "Free battery delivery and installation. Available 24/7 in some parts of Metro Manila and Metro Cebu.",
              },
              {
                icon: <IoRibbonSharp className="" />,
                title: "E-Warranty",
                desc: "Keeps your Motolite warranty in reach, through RES-Q and our nationwide warranty system.",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="relative border border-gray-100 overflow-hidden bg-gray-50 p-16 rounded-xl shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-1 flex-col items-center justify-center">
                  <div className="absolute text-gray-300 -top-5 left-10 text-[300px] opacity-30 transform -translate-x-1/2 -rotate-24">
                    {service.icon}
                  </div>
                  <h4 className="text-xl z-10 font-semibold mb-3 text-[#8B3A3A]">
                    {service.title}
                  </h4>
                  <p className="text-gray-700 z-10">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section id="cars" className="max-w-7xl  px-6 mx-auto py-16">
        <h3 className="text-3xl font-bold mb-10 text-center">
          Featured <span className="text-[#8B3A3A]">Products</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhcHpE7722XwZdLV6fIgHYDt2k-HIX4xk8Ww&s",
              name: "Motorcycle",
              price: "$65,000",
              desc: "A motorcycle battery with a high capacity and a long lifespan.",
            },
            {
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD0LZ0TJIxVEGpocB4KxR6ws1rfSyknbT9SmtR85lmnHhVTKMFz-lIzcxZXs3Sya3jihQ&usqp=CAU",
              name: "Automotive",
              price: "$120,000",
              desc: "A vehicle battery with a high capacity and a long lifespan.",
            },
            {
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9OXRS5b2KBTFmZRCslTtEwiHPFCKCtUlt40tJ5cAPo2DzVznJDeHI6HU4AgOWCWnQu_c&usqp=CAU",
              name: "Heavy Commercial",
              price: "$95,000",
              desc: "Heavy duty truck battery with a high capacity and a long lifespan.",
            },
          ].map((car, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={car.img}
                alt={car.name}
                className="h-56 w-full object-contain"
              />
              <div className="p-5">
                <div className="flex justify-between items-center">
                  <h4 className="text-xl font-semibold mb-2">{car.name}</h4>
                  <p className="text-gray-700 mb-4">{car.price}</p>
                </div>
                <p className="text-gray-500 mb-4">{car.desc}</p>
                <button className="bg-[#8B3A3A] text-sm text-white px-4 py-3 rounded-lg hover:bg-[#732d2d]">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us */}
      <div className="px-5">
        <section className="mx-auto max-w-7xl rounded-2xl mb-10 py-16 md:px-6 text-white">
          <div className="max-w-7xl mx-auto bg-[#791212] rounded-2xl p-8 md:p-16 text-center">
            <h3 className="text-3xl font-bold">Contact Us</h3>

            {/* Contact Form Section */}
            <section className="max-w-7xl mx-auto md:px-6 py-16">
              <div className="flex flex-col md:flex-row gap-10">
                {/* Left: Contact Info */}
                <div className="flex-1 flex flex-col gap-6">
                  <h3 className="text-xl font-medium text-start text-[#FFD700] uppercase tracking-wide">
                    We respond in 24 hours.
                  </h3>

                  <p className="text-gray-200 text-start">
                    For Product Price Inquiries, Service Requests, or Warranty
                    Concerns you may reach us through our Express Hatid hotline
                    for immediate assistance.
                  </p>

                  <div className="flex items-center gap-4">
                    <span className="text-gray-800 bg-[#FFD700] p-2 rounded-full text-xl">
                      <FaLocationDot />
                    </span>
                    <p className="text-gray-200 text-start">
                      123 Motolite St., Makati City, Philippines
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-gray-800 bg-[#FFD700] p-2 rounded-full text-xl">
                      <IoCallSharp />
                    </span>
                    <p className="text-gray-200 text-start">
                      Globe: 09123456789 | Smart: 09123456789
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-gray-800 bg-[#FFD700] p-2 rounded-full text-xl">
                      <MdEmail />
                    </span>
                    <p className="text-gray-200 text-start">
                      support@motolite.com
                    </p>
                  </div>

                  <p className="text-start text-gray-200">
                    Motolite is the one to call for battery purchase and
                    replacements. We are able to reach you anywhere in the
                    country, day or night. Whether your battery needs a jump or
                    you need a replacement car battery delivered, call us for
                    the most reliable service.
                  </p>
                </div>

                {/* Right: Contact Form */}
                <form
                  className="flex-1 flex flex-col gap-4"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="border border-gray-300 text-gray-500 bg-[#F5F5F5] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="border bg-[#F5F5F5] text-gray-500 border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                    required
                  />
                  <textarea
                    placeholder="Enter your message..."
                    rows={5}
                    className="border bg-[#F5F5F5] text-gray-500 border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-[#8B3A3A] hover:bg-[#732d2d] text-white px-6 py-3 rounded-md font-semibold transition"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </section>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer id="contact" className="bg-[#791212] text-gray-100 md:py-10">
        <div className="max-w-7xl mx-auto px-6 pt-10 md:px-10">
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-16">
            {/* Logo Section */}
            <div className="flex flex-col items-start">
              <img
                src={motolitelogo}
                alt="Motolite Logo"
                className="h-15 md:h-18 mb-5"
              />
              <p className="text-sm text-gray-300 leading-snug max-w-xs">
                Powering every journey with reliability and trust. Motolite —
                your partner for quality automotive batteries and aftercare.
              </p>
            </div>

            {/* Links Section */}
            <div className="flex flex-wrap md:flex-nowrap gap-10 md:gap-16">
              {/* Quick Links */}
              <div>
                <h3 className="text-base font-light uppercase mb-1 tracking-wide">
                  Quick Links
                </h3>
                <div className="w-5 h-[3px] bg-[#FFD700] mb-4 "></div>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="#services"
                      className="hover:text-gray-300 transition"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#cars" className="hover:text-gray-300 transition">
                      Featured Cars
                    </a>
                  </li>
                  <li>
                    <a
                      href="#testimonials"
                      className="hover:text-gray-300 transition"
                    >
                      Testimonials
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="hover:text-gray-300 transition"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-base font-light mb-1 uppercase tracking-wide">
                  Social
                </h3>
                <div className="w-5 h-[3px] bg-[#FFD700] mb-4 "></div>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gray-300 transition"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gray-300 transition"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gray-300 transition"
                    >
                      Twitter
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gray-300 transition"
                    >
                      YouTube
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="text-base font-light mb-1 uppercase tracking-wide">
                  Legal
                </h3>
                <div className="w-5 h-[3px] bg-[#FFD700] mb-4 "></div>
                <ul className="space-y-3 text-sm ">
                  <li>
                    <a href="#" className="hover:text-gray-300 transition">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-gray-300 transition">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-gray-300 transition">
                      Disclaimer
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Divider + Bottom Text */}
          <div className="mt-10 border-t border-[#8a3434] pt-6 text-center text-sm pb-5 text-gray-200">
            © {new Date().getFullYear()} Motolite. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
