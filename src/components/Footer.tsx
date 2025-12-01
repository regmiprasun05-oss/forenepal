import React from "react";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer
      className="bg-[#2E2E2E] text-white mt-12 pt-5 pb-3"
      style={{ fontFamily: "Nunito, sans-serif" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 py-4 grid sm:grid-cols-3 gap-6">

        {/* Logo & Description */}
        <div className="flex flex-col items-start">
          <img
            src="/image 1 (2).jpg"
            className="w-24 h-auto mb-3"
          />

          <p className="text-sm leading-snug font-normal lg:ml-[-70px]">
            Ride with a purpose. Explore Nepal. Empower communities.<br /> 
            From the streets of Nepal to the hearts of its people.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-12 mt-4">
            <div className="w-5 h-5 flex items-center justify-center border border-[#988686] rounded">
              <FaFacebook className="w-3 h-3" />
            </div>

            <div className="w-5 h-5 flex items-center justify-center border border-[#988686] rounded">
              <FaLinkedin className="w-3 h-3" />
            </div>

            <div className="w-5 h-5 flex items-center justify-center border border-[#988686] rounded">
              <FaInstagram className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm font-normal">
            <li>Home</li>
            <li>About Us</li>
            <li>Gallery</li>
            <li>Contact</li>
            <li>Participant List</li>
          </ul>
        </div>

        {/* Services & Contact */}
        <div className="flex flex-col sm:flex-row gap-6">
          <div>
            <h4 className="text-sm font-semibold mb-2 lg:ml-[-175px] sm:ml-[-80px] md:ml-[-80px]">Services</h4>
            <ul className="space-y-1 text-sm font-normal lg:ml-[-175px] sm:ml-[-80px] md:ml-[-80px]">
              <li>ForeNepal</li>
              <li>Business Facilities</li>
              <li>Event Hosting</li>
              <li>Tourism Support</li>
            </ul>
          </div>

          <div className="mt-4 sm:mt-0 sm:ml-6">
            <h4 className="text-sm font-semibold mb-2 lg:ml-[55px]">Contact</h4>
            <ul className="text-sm space-y-1 font-normal lg:ml-[55px]">
              <li>Rabibhawan, Kathmandu Nepal</li>
              <li>info.hotelapanepal@gmail.com</li>
              <li>+977 98XXXXXXXXXX</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-center mt-4">
        <div className="w-full max-w-[1280px] border-t border-gray-200">
          <div className="mx-auto px-5 py-3 flex flex-col sm:flex-row text-xs text-gray-400 gap-1">
  <span className="sm:flex-1 text-center sm:text-left font-normal">
    © 2025 ForeNepal Pvt. Ltd. All rights reserved.
  </span>

  <span className="sm:flex-1 text-center font-normal">
    Privacy Policy
  </span>

  <span className="sm:flex-1 text-center sm:text-right font-normal">
    Developed by Tech Nirvana
  </span>
</div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
