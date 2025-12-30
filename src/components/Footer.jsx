import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

<div>
            <h4 className="text-lg font-semibold mb-4">About TechNova</h4>
            <p className="text-gray-400">
              TechNova delivers innovative IT solutions including software
              development, cloud computing, and digital transformation.
            </p>

            <div className="flex space-x-4 mt-4">
              <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
              <FaTwitter className="hover:text-blue-400 cursor-pointer" />
              <FaLinkedinIn className="hover:text-blue-600 cursor-pointer" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            </div>
          </div>
          {/* 1️⃣ Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-white">Portfolio</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-white">Careers</Link></li>
            </ul>
          </div>

          {/* 2️⃣ Company Info */}
          

          {/* 3️⃣ Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Web Development</li>
              <li>Mobile App Development</li>
              <li>Cloud Solutions</li>
              <li>UI / UX Design</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          {/* 4️⃣ Location / Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Location</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 123 Tech Park</li>
              <li>Sapana sangeeta , indore </li>
              <li> +91 </li>
              <li>✉️ info@technova.com</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">
          <p>© {new Date().getFullYear()} TechNova. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
