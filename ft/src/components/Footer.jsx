import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import  dolist  from "../assets/dolist.png";



const Footer = () => {
  
  return (
    <footer className="bg-white border-t mt-10 border-gray-200 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 ">
        <div className="">
          <div className="flex items-center space-x-2 mb-4 ">
            <div className="   flex items-center justify-center  ">
            
              <img src={dolist} 
                alt=""
                className="w-24 h-16"
              />
            </div>
          </div>

          <p className="text-sm mb-4">
            Subscribe to our newsletter for the latest features and updates
            delivered to you.
          </p>

          <form className="flex items-center">
            <input
              type="email"
              placeholder="Your email here"
              className="w-full px-3 py-2 border border-gray-400 rounded-l-md focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#ff4d58] text-white px-5 py-2 rounded-r-md hover:bg-[#e6404c] transition-all"
            >
              Join
            </button>
          </form>

          <p className="text-xs text-gray-500 mt-3">
            By subscribing, you consent to our{" "}
            <a href="#" className="underline text-gray-700">
              Privacy Policy
            </a>{" "}
            and agree to receive updates.
          </p>
        </div>

        <div className="">
          <h3 className="font-semibold text-lg mb-3 ">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-500">Home Page</a></li>
            <li><a href="#" className="hover:text-red-500">About Us</a></li>
            <li><a href="#" className="hover:text-red-500">Contact Us</a></li>
            <li><a href="#" className="hover:text-red-500">Blog Posts</a></li>
            <li><a href="#" className="hover:text-red-500">FAQs</a></li>
          </ul>
        </div>

        <div className="">
          <h3 className="font-semibold text-lg mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-500">Help Center</a></li>
            <li><a href="#" className="hover:text-red-500">User Guide</a></li>
            <li><a href="#" className="hover:text-red-500">Community Forum</a></li>
            <li><a href="#" className="hover:text-red-500">Feedback</a></li>
            <li><a href="#" className="hover:text-red-500">Support</a></li>
          </ul>
        </div>

        <div className="">
          <h3 className="font-semibold text-lg mb-3">Connect With Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center space-x-2">
              <FaFacebook className="text-red-500" /> <span>Facebook</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaInstagram className="text-red-500" /> <span>Instagram</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaXTwitter className="text-red-500" /> <span>X</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaLinkedin className="text-red-500" /> <span>LinkedIn</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaYoutube className="text-red-500" /> <span>YouTube</span>
            </li>
          </ul>
        </div>

      



      </div>
    </footer>
  );
};

export default Footer;
