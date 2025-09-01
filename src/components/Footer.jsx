
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-6 py-12">
        
        {/* Links */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-amber-300">Explore</h2>
          <ul className="flex flex-col gap-2 text-lg">
            <li className="hover:text-amber-400 transition cursor-pointer">Features</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Pricing</li>
            <li className="hover:text-amber-400 transition cursor-pointer">FAQ</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Download</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="font-bold text-2xl mb-3 text-amber-300">Subscribe</h2>
          <p className="text-gray-300 text-base mb-4">
            Subscribe to our newsletter for the latest updates and offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-md text-white w-full sm:w-auto hover:bg-gray-700  transition"
            />
            <button className="px-6 py-2 bg-amber-400 hover:bg-amber-300 transition rounded-md font-medium text-black">
              Subscribe
            </button>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="font-bold text-2xl mb-3 text-amber-300">Follow Us</h2>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition"
            >
              <img src="/twitter.png" alt="twitter" className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition"
            >
              <img src="/instagram.png" alt="instagram" className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition"
            >
              <img src="/facebook.png" alt="facebook" className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 py-4 text-gray-400 text-sm gap-4">
          <p>© {new Date().getFullYear()} Roxa. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-400 transition">
              Contact Us
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
