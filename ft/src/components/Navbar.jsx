import React, { useState, useCallback, useContext } from "react";
import { NavLink } from "react-router-dom";
import { User, LogIn } from "lucide-react";
import Home from "../pages/Home";
import { useNavigate } from "react-router-dom";
import { FaRegUser } from "react-icons/fa6";
import { PopupContext } from "../context/PopupContext";
import { FaBars } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import dolist from "../assets/dolist.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);

  const {
    user,
    handleLogout,
    handlePopup,
    isLoggedIn,
    setShowProfileDropdown,
    showProfileDropdown,
    handleLogin,
  } = useContext(PopupContext);

  const [showPopup, setShowPopup] = useState(false);

  // const handlePopup = () => {
  //   setShowPopup(true);
  // }

  const closePopup = () => {
    setShowPopup(false);
  };

  // const handlePopup = () =>  setShowPopup(true);
  // const closePopup = () => setShowPopup(!showPopup)

  const navigate = useNavigate();

  function profileclick() {
    navigate("/otp");
    setShowProfileDropdown();
  }

  function click() {
    navigate("/signup");
  }

  const handleContinuelogout = () => {
    handleLogout();
    navigate("/");
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <nav className="bg-white shadow-md fixed top-0 w-full z-10  ">
        <div className="max-w-7xl mx-auto px-4  sm:px-6 lg:px-8 ">
          <div className="flex justify-between h-16 mr-5 items-center">
            <div className="  sm:hidden">
              <div className="flex items-center justify-between p-1  ">
                <button
                  onClick={toggleSidebar}
                  className="text-xl p-1 rounded-md hover:bg-gray-200 transition"
                >
                  <FaBars />
                </button>
              </div>

              {isOpen && (
                <div
                  onClick={toggleSidebar}
                  className="fixed inset-0 bg-black bg-opacity-40 z-40"
                >
                  {" "}
                </div>
              )}

              <div
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 
                ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
              >
                <div className="flex justify-between items-center p-4 border-b">
                  <h2 className="text-lg font-semibold">Menu</h2>
                  <button onClick={toggleSidebar} className="text-2xl">
                    <IoClose />
                  </button>
                </div>

                <nav className="p-4 space-y-4">
                  <button className="block py-2 text-gray-700 hover:text-green-600">
                    About Us
                  </button>

                  <button className="block py-2 text-gray-700 hover:text-green-600">
                    Features
                  </button>
                  <button className="block py-2 text-gray-700 hover:text-green-600">
                    More options
                  </button>

                  <button className="block py-2 text-gray-700 hover:text-green-600">
                    Contact
                  </button>
                </nav>
              </div>
            </div>

            <div className="lg:ml-10 ml-2 ">
              <img
                src={dolist}
                alt="solist"
                className="  min-w-20 max-w-[80%]"
              />
            </div>

            <div className="hidden sm:flex space-x-5  ">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `rounded-md font-medium transition ${
                    isActive
                      ? "text-orange-500 whitespace-nowrap"
                      : "text-gray-700 hover:text-green-600 whitespace-nowrap"
                  }`
                }
              >
                About Us
              </NavLink>

              <NavLink
                to="/aboutus"
                className={({ isActive }) =>
                  `rounded-md font-medium transition ${
                    isActive
                      ? "text-orange-500 whitespace-nowrap"
                      : "text-gray-700 hover:text-green-600 whitespace-nowrap"
                  }`
                }
              >
                Features
              </NavLink>

              <NavLink
                to="/moreoptions"
                className={({ isActive }) =>
                  `rounded-md font-medium transition ${
                    isActive
                      ? "text-orange-500 whitespace-nowrap"
                      : "text-gray-700 hover:text-green-600 whitespace-nowrap"
                  }`
                }
              >
                More options
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `rounded-md font-medium transition ${
                    isActive
                      ? "text-orange-500"
                      : "text-gray-700 hover:text-green-600"
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            <div className="flex justify-start  w-96 ">
              <div className="flex  gap-5">
                <button
                  // onClick={handleLogin}
                  className="flex items-center border whitespace-nowrap border-[#FF3E54] gap-2 text-[#FF3E54] px-5 py-1 rounded-lg   font-thin transition-colors duration-200 "
                >
                  Log In
                </button>

                <button
                  onClick={handlePopup}
                  className="flex items-center gap-2 bg-[#FF3E54] text-white px-5 py-1 rounded-lg  border font-thin transition-colors duration-200 "
                >
                  signup
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
