import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaMapMarkedAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import logo from "../assets/images/foodly1.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary py-10 mt-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Logo + Description */}
        <div>
          <img src={logo} alt="Foodly" className="h-14 w-16 mb-3" />
          <p className="text-sm text-gray-600">
            Fresh meals delivered to your doorstep every day.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/" className="hover:text-yellow-500">Home</Link></li>
            <li><Link to="/menu" className="hover:text-yellow-500">Menu</Link></li>
            <li><Link to="/about" className="hover:text-yellow-500">About</Link></li>
            <li><Link to="/faqs" className="hover:text-yellow-500">FAQs</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-500">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="font-bold mb-3">Contact Us</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-3">
              <FaMapMarkedAlt className="text-xl mt-1" />
              <span>
                GM Complex, Mahalaxmisthan Road, Lagankhel, Lalitpur, Nepal.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-lg" />
              <span>+977-9800000000</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-lg" />
              <span>foodly@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-bold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="text-blue-600 text-2xl">
              <FaFacebook />
            </a>
            <a href="#" className="text-pink-500 text-2xl">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <p className="text-center text-gray-600 text-sm mt-10">
        © {new Date().getFullYear()} Foodly. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
