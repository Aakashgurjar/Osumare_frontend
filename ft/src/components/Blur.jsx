import React, { useContext, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { PopupContext } from "../context/PopupContext";
import { RxCross2 } from "react-icons/rx";


const Blur = () => {
  const {
    showPopup,
    otpWindow,
    closePopup,
    submissions,
    setSubmissions,
    setOtpWindow,
    setShowPopup,
    handleLogin,
  } = useContext(PopupContext);

  const clickwindow = () => {
    setShowPopup(false);
    setOtpWindow(true);
  };

  function cross() {
    setOtpWindow(false);
  }

  const handleContinueClick = () => {
    handleLogin();
    setOtpWindow(false);

  };

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    languages: [],
    email: "",
    agree: false,
  });

  console.log("formData  :-", formData);


  const handleLanguageChange = (lang) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter((l) => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.gender ||
      !formData.email
    ) {
      alert("Please fill all required fields before submitting!");
      return;
    }

    setSubmissions((prev) => [...prev, formData]);


    setFormData({
      firstName: "",
      lastName: "",
      gender: "",
      languages: [],
      email: "",
      agree: false,
    });

    clickwindow();
  };

  return (
    <div>
      {showPopup && (
        <div className="fixed inset-0 flex items-end sm:items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-t-3xl sm:rounded-xl shadow-2xl w-full sm:w-[90%] sm:max-w-md relative animate-in slide-in-from-bottom-4 sm:slide-in-from-top-4 duration-300 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closePopup}
              className="absolute top-10 right-10  flex items-center justify-center rounded-full  z-10"
            >
              <RxCross2 className=" text-xl"/>

            </button>

            <div className="p-6 pt-3">
              <div className="sm:hidden w-12 h-1 border-red-300 border-2 bg-gray-300 rounded-full mx-auto mb-4"></div>

              <div className="w-full max-w-md mx-auto bg-white  rounded-2xl  p-3 sm:p-5 ">
                <div className="flex justify-between items-center mb-1">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                    Get Started Today!
                  </h2>
                </div>
                <p className="text-gray-600 text-sm sm:text-base mb-2">
                  Fill in your details and take control of your tasks.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            firstName: e.target.value,
                          })
                        }
                        required
                        placeholder="Enter your first name"
                        className="w-full px-3 py-2 border border-gray-300 bg-[#ffecee] rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff3b57]"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        required
                        placeholder="Enter your last name"
                        className="w-full px-3 py-2 border border-gray-300 bg-[#ffecee] rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff3b57]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Gender
                    </label>
                    <div className="flex gap-4">
                      {["Male", "Female"].map((g) => (
                        <label
                          key={g}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={formData.gender === g}
                            onChange={() =>
                              setFormData({ ...formData, gender: g })
                            }
                            required
                            className="accent-[#ff3b57]"
                          />
                          <span className="text-gray-800 text-sm">{g}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Language
                    </label>
                    <div className="flex flex-col gap-2">
                      {["English", "Hindi", "Marathi"].map((lang) => (
                        <label
                          key={lang}
                          className="flex items-center gap-2 px-3 py-2 bg-[#ffecee] rounded-md cursor-pointer"
                        >
                          <input
                            id={lang}
                            type="checkbox"
                            checked={formData.languages.includes(lang)}
                            onChange={() => handleLanguageChange(lang)}
                            className="accent-[#ff3b57]"
                          />
                          <span className="text-gray-800 text-sm">{lang}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="Enter your email address"
                      required
                      className="w-full px-3 py-2 border border-gray-300 bg-[#ffecee] rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff3b57]"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.agree}
                      onChange={() =>
                        setFormData({ ...formData, agree: !formData.agree })
                      }
                      className="accent-[#ff3b57] border border-gray-400"
                    />
                    <p className="text-sm text-gray-700">
                      I agree to the{" "}
                      <span className="text-[#ff3b57] font-medium cursor-pointer">
                        terms and conditions
                      </span>
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#ff3E54] text-white font-bold py-2 rounded-lg text-base transition-colors duration-200 mb-4"
                  >
                    Done
                  </button>
                </form>

              </div>
            </div>
          </div>
        </div>
      )}

      {otpWindow && (
        <div className="fixed inset-0 flex items-end sm:items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-t-3xl sm:rounded-xl shadow-2xl w-full sm:w-[90%] sm:max-w-sm relative animate-in slide-in-from-bottom-4 sm:slide-in-from-top-4 duration-300 max-h-[90vh] overflow-y-auto">
            <button
              onClick={cross}
              className="absolute top-4 right-4 w-8 h-8  flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 z-10"
            >
              ×
            </button>

            <div className="p-6 pt-8">
              <div className="sm:hidden w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>

              <h3 className="text-xl font-bold mb-3 text-center text-gray-800">
                ❤
              </h3>

              <h3 className="text-xl font-bold mb-2 text-center text-gray-800">
                Thank you for connect with us
              </h3>

              <h3 className="text-sm  mb-6 text-center ">
                our team will contracting with you soon
              </h3>

              <button
                onClick={handleContinueClick}
                className="w-full bg-[#ff3E54]  text-white font-bold py-2 rounded-lg text-base transition-colors duration-200"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blur;
