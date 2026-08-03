import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import Logo from "../Logo/Logo";

const Footer = () => {
  return (
    <footer className="bg-linear-to-b from-[#f7f1fd] to-[#f3f1ff] border-[#7132CA]/50">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo></Logo>

            <p className="text-gray-600 mt-8 max-w-md leading-relaxed">
              Your trusted platform for discovering events, booking tickets, and
              managing successful event experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="hover:text-[#7132CA] cursor-pointer">Home</li>
              <li className="hover:text-[#7132CA] cursor-pointer">Events</li>
              <li className="hover:text-[#7132CA] cursor-pointer">About Us</li>
              <li className="hover:text-[#7132CA] cursor-pointer">
                Contact Us
              </li>
              <li className="hover:text-[#7132CA] cursor-pointer">FAQs</li>
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h3 className="font-semibold text-lg mb-4">For Users</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="hover:[#301CA0] cursor-pointer">Buy Tickets</li>
              <li className="hover:text-[#301CA0] cursor-pointer">
                Become Organizer
              </li>
              <li className="hover:text-[#301CA0] cursor-pointer">
                My Bookings
              </li>
              <li className="hover:text-[#301CA0] cursor-pointer">
                Organizer Dashboard
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>📍 Dhaka, Bangladesh</li>
              <li>📧 support@ticketo.com</li>
              <li>📞 +880 1234-567890</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-[#7132CA] flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Social Icons */}
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:text-[#7132CA]hover:shadow-md transition cursor-pointer">
              <FaFacebookF size={18} />
            </button>

            <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:text-[#301CA0]hover:shadow-md transition cursor-pointer">
              <FaInstagram size={18} />
            </button>

            <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:text-[#7132CA]hover:shadow-md transition cursor-pointer">
              <FaLinkedinIn size={18} />
            </button>

            <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:text-black hover:shadow-md transition cursor-pointer">
              <FaXTwitter size={18} />
            </button>
          </div>

          {/* Copyright */}
          <div className="text-sm text-gray-500 text-center md:text-right">
            <p>© 2026 Ticketo. All rights reserved.</p>
            <p className="mt-1">Made with ❤️ for event lovers.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
