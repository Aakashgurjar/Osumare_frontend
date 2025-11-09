import React , { useState , useContext } from 'react'
import { FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import  man  from "../assets/user.png";
import  girl  from "../assets/girl.png";
import { NavLink } from "react-router-dom";
import { PopupContext } from '../context/PopupContext'
import { MdDelete } from "react-icons/md";
import mobile from '../assets/mobile.png'



import { ChevronLeft, ChevronRight } from "lucide-react";

import { FaLink, FaPaperPlane, FaUsers, FaRegListAlt } from "react-icons/fa";
import Blur from '../components/Blur';


const Home = () => {

  const {
    user,
    handleLogout,
    handlePopup,
    submissions, setSubmissions ,

    isLoggedIn,
    setShowProfileDropdown,
    showProfileDropdown,
    handleLogin,
  } = useContext(PopupContext);




  const features = [
    {
      id: "01",
      icon: <FaLink className="text-[#ff4d58] text-4xl" />,
      title: "User-Friendly Interface",
      desc: "Our platform offers seamless task management to boost your efficiency.",
    },
    {
      id: "02",
      icon: <FaPaperPlane className="text-[#ff4d58] text-4xl" />,
      title: "Collaborate & Share Effortlessly",
      desc: "Invite team members to work together and achieve your goals faster.",
    },
    {
      id: "03",
      icon: <FaUsers className="text-[#ff4d58] text-4xl" />,
      title: "Effortless Collaboration",
      desc: "Invite team members to work together and achieve your goals faster.",
    },
    {
      id: "04",
      icon: <FaRegListAlt className="text-[#ff4d58] text-4xl" />,
      title: "Seamless Access",
      desc: "Stay connected and manage your tasks on the go with ease.",
    },
  ];




  
const testimonials = [
  {
    text: "Using this website has made my tasks so much easier! I can't imagine my day without it.",
    name: "Sherri Cronin",
    title: "Project Manager, TechCorp",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
  },
];



const [index, setIndex] = useState(0);
const { text, name, title, image } = testimonials[index];

const prevSlide = () =>
  setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
const nextSlide = () =>
  setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));



const handleDelete = (index) => {
  setSubmissions((prev) => prev.filter((_, i) => i !== index));
};



  return (
    <div className="relative mt-16">
       <Blur />

      <section className="bg-[#f8f8fc] text-center py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#1a1443] mb-6">
          Simplify Your Life with Our <br className="hidden md:block" /> Todo App
        </h1>

        <p className="text-gray-500 text-base md:text-lg mb-10 leading-relaxed">
          Stay organized and boost your productivity with our intuitive todo website.
          <br className="hidden md:block" />
          Experience a modern approach to task management that fits your lifestyle.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button onClick={ handlePopup}
          className="bg-[#ff4d58] text-white font-semibold text-lg px-8 py-3 rounded-full shadow hover:bg-[#e6404c] transition-all">
            Get started
          </button>
          <button className="border-2 border-[#ff4d58] text-[#ff4d58] font-semibold text-lg px-8 py-3 rounded-full hover:bg-[#ff4d58] hover:text-white transition-all">
            Learn more
          </button>
        </div>
      </div>
      </section>


      <section className="bg-[#f8f8fc]  flex flex-col sm:flex-row lg:flex-row items-stretch justify-center gap-6 px-6 py-12 md:px-10 lg:px-16">

      <div className="bg-[#ff3E54] text-white flex flex-col justify-center rounded-3xl px-12 py-7 h- lg:w-3/5">
        <h1 className="text-[2.5rem] md:text-[3.5rem] lg:text-[6rem] font-semibold leading-tight mb-6">
          <span className="block opacity-45">Organize.</span>
          <span className="block opacity-80">Achieve.</span>
          <span className="block opacity-80">Relax.</span>
          
        </h1>
        <p className="text-white/80 text-base md:text-lg mb-20 max-w-xl">
          Turn clutter into clarity, chaos into control, and dreams into done.
          Bold visions into market success.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={ handlePopup}
          className="bg-white text-black font-medium px-6 py-3 rounded-full shadow hover:bg-gray-100 transition-all">
            Get Started Today
          </button>
          <button className="bg-[#ff6570] text-white font-medium px-6 py-3 rounded-full shadow hover:bg-[#ff7b86] transition-all">
            Discover Features
          </button>
        </div>
      </div>

      <div className="relative  rounded-3xl overflow-hidden">
        <img
          src={man}
          alt="User"
          className=" h-full object-fill w-full"
        />

        <div className="absolute inset-0  flex flex-col justify-between text-white p-4 sm:px-1 md:p-8">
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold opacity-50">Your Tasks.</h2>
            <h2 className="text-2xl md:text-4xl font-bold opacity-80">Our Tools.</h2>
          </div>

          <div className="absolute top-6 right-6 flex gap-2">
            <span className="w-2 h-2 bg-white/70 rounded-full"></span>
            <span className="w-2 h-2 bg-white/50 rounded-full"></span>
            <span className="w-2 h-2 bg-white/50 rounded-full"></span>
          </div>

          <div className="absolute   inset-y-0 left-4 flex items-center">
            <button className="p-2  rounded-full  transition">
              <FaChevronLeft />
            </button>
          </div>
          <div className="absolute   inset-y-0 right-4  flex items-center">
            <button className="p-2  rounded-full  transition">
              <FaChevronRight />
            </button>
          </div>

          <div className=" relative w-full flex items-center justify-between mt-auto ">
            <div className=''>
              <p className="font-semibold whitespace-nowrap text-black flex items-center gap-2">
              
                Freddie Halvorson
              </p>
              <p className="text-[0.7rem] text-gray-600 whitespace-nowrap">
                Chief Productivity Enthusiast
              </p>
            </div>

            <div> 
            <button className=" bg-black  text-white p-4 rounded-full hover:bg-white hover:text-black transition">
              <FaPlay />
            </button>
            </div>

           
          </div>
        </div>
      </div>
     </section>


     <section className="bg-white py-20 px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#101a46] mb-14">
          Transform Your Productivity with Our <br className="hidden sm:block" /> 
          Innovative To-Do List Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-[#f8f8fc] rounded-2xl p-8 text-left shadow-sm hover:shadow-md transition-all duration-300 relative"
            >
              <div className="absolute top-5 right-6 text-4xl font-extrabold text-gray-200">
                {feature.id}
              </div>

              <div className="bg-white w-16 h-16 flex items-center justify-center rounded-xl mb-6 shadow">
                {feature.icon}
              </div>

              <h3 className="text-[#101a46] font-bold text-lg mb-3">
                {feature.title}
              </h3>

              <div className="flex items-center space-x-2 mb-4">
                <span className="w-12 h-[3px] bg-[#ff4d58] rounded-full"></span>
                <span className="w-4 h-[3px] bg-[#ff4d58] rounded-full"></span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>




      


      <section className="w-full bg-white py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold text-[#0b1a4a] mb-6">
          Customer Testimonials
        </h2>

        <p className="text-gray-800 text-base sm:text-lg">
          This tool has transformed my productivity and organization!
        </p>
      </div>
    </section>




    <div className="flex flex-col  lg:flex-row items-center justify-between max-w-6xl mx-auto px-24 py-5 ">
      <div className="relative w-96 h-[500px] flex border-[12px] border-[#ff3b57]  ">

        <div className='w-[35vw] h-[400px] absolute left-20 top-10   ml-2  flex flex-col justify-center   bg-white '>
        <p className="text-xl sm:text-2xl   md:text-3xl font-bold text-gray-900 ">
          {text}
        </p>

        <div className="flex items-center mt-8 gap-3  ">
          <div className="w-6 h-6 bg-[#ff3b57] flex items-center justify-center">
            aa
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
              {name}
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">{title}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-8  ">
          <button
            onClick={prevSlide}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#ff3b57] text-[#ff3b57] hover:bg-[#ff3b57] hover:text-white transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#ff3b57] text-white hover:opacity-90 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        </div>

      </div>

      <div className=" flex border-[12px] border-[#ff3b57]">
        <img
          src={girl}
          alt={name}
          className="m-2 "
        />
      </div>

    </div>



    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 md:gap-3 lg:px-20 py-10 bg-white">
      <div className="md:w-1/2 w-full flex justify-center mb-8 md:mb-0 ">
        <img
        src={mobile}
        alt="Phone Preview"
          className="w-full max-w-xl rounded-lg shadow-lg"
        />
      </div>

      <div className="md:w-1/2 w-full text-center md:text-left space-y-4 ">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
          Start Organizing Your Life Today
        </h1>
        <p className="text-gray-600 text-base sm:text-lg">
          Join us now and transform your productivity with our intuitive to-do list platform!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md font-medium transition">
            Sign Up
          </button>
          <button className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 py-2 rounded-md font-medium transition">
            Learn More
          </button>
        </div>
      </div>
    </section>



    <section className=''>
    {submissions.length > 0 && (
        <div className="mt-8 overflow-x-auto">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Submitted Data
          </h3>
          <table className="min-w-full border border-gray-200 text-sm">
            <thead>
              <tr className="bg-gray-50 text-black">
                <th className="px-4 py-2 text-left font-semibold"> Name</th>
                <th className="px-4 py-2 text-left"> </th>
                <th className="px-4 py-2 text-left font-semibold">Gender</th>
                <th className="px-4 py-2 text-left font-semibold">Languages</th>
                <th className="px-4 py-2 text-left font-semibold">Email</th>
                <th className="px-4 py-2 text-left"> </th>

              </tr>
            </thead>
            <tbody>

              {submissions.map((data, index) => (
                <tr
                  key={index}
                  className="odd:bg-white even:bg-gray-50 border-t border-gray-200"
                >
                  <td className="px-4 py-2 ">{data.firstName} {data.lastName}</td>
                  <td className="px-4 py-2"></td>
                  <td className="px-4 py-2">{data.gender}</td>
                  <td className="px-4 py-2">
                    {data.languages.length > 0
                      ? data.languages.join(", ")
                      : "—"}
                  </td>
                  <td className="px-4 py-2">{data.email}</td>
               
                  <td className="border border-gray-300 px-3 py-2 text-center">
                <button
                  onClick={() => handleDelete(index)}
                  className="bg-[#ff3b57] text-white px-3 py-1 rounded-md hover:opacity-90 transition"
                >
                   <MdDelete />
              
                </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}


    </section>






      
    </div>
  )
}

export default Home
