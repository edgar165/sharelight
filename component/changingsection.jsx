import React, { useState, useEffect } from "react";

export default function HeroSection() {
  const slides = [
    {
      id: 1,
      bg: "bg-[#ab0000]",
      content: (
        <div className="flex flex-row items-center justify-between px-10 h-full">
          <div className="text-white max-w-xl">
            <h2 className="text-3xl font-bold">
              Now you can manage all your <br /> account activities on one
              platform with
            </h2>
            <h1 className="text-6xl font-extrabold mt-3">
              <span className="text-yellow-400">single</span>view
            </h1>

            <p className="mt-4 text-lg">
              LW’s Central Energy Management System
            </p>

            <button className="bg-red-600 mt-6 px-6 py-3 rounded-full text-white font-semibold">
              click here →
            </button>
          </div>

          <div className="hidden md:block items-center">
            <div className="w-[550px] h-[250px] bg-white rounded-xl">
              <img src="sl.png" alt="" />
            </div>
          </div>
        </div>
      ),
    },

    {
      id: 2,
      bg: "bg-[#ffb400]",
      content: (
        <div className="flex items-center justify-between px-10 h-full">
          <div className="text-white max-w-xl">
            <h1 className="text-6xl font-extrabold leading-tight">
              all your bills <br />
              <span className="text-red-700">in one place</span>
            </h1>

            <p className="mt-4 text-lg">
              Sms | Email | LW Mobile App | Short Code | LW Website
            </p>

            <button
              className="bg-red-600 mt-6 px-6 py-3 rounded-full text-white font-semibold 
              hover:transition-transform duration-500 ease-in-out hover:scale-110 active:scale-105 hover:bg-red-800 
              cursor-pointer"
            >
              click here →  
            </button>
          </div>

          <div className="hidden md:block">
            <div className="w-[500px] h-[200px] flex items-center justify-center">
              <img src="bwr-removebg-preview.png" alt="" />
            </div>
          </div>
        </div>
      ),
    },

    {
      id: 3,
      bg: "bg-[#b80000]",
      content: (
        <div className="flex items-center justify-between px-10 h-full">
          <div className="text-white max-w-xl">
            <h1 className="text-6xl font-extrabold leading-tight">
              Report and <br /> Get Rewarded!
            </h1>

            <p className="mt-4 text-lg max-w-md">
              For established cases of energy theft, the whistleblower will be
              rewarded from the reconnection fee paid by the culprit in
              accordance with NERC Order.
            </p>

            <button
              className="bg-yellow-400 mt-6 px-6 py-3 rounded-full text-black font-semibold 
              hover: transition-transform duration-500 ease-in-out hover:scale-110 active:scale-105 hover:bg-yellow-600
              cursor-pointer"
            >
              Click here
            </button>

            <span className="ml-3 text-white underline cursor-pointer">
              For more information
            </span>
          </div>

          <div className="hidden md:block">
            <div className="w-[380px] h-[380px] bg-yellow-500 opacity-30">
              <img src="download (4).jpeg" alt="" />
            </div>
          </div>
        </div>
      ),
    },

    {
      id: 4,
      bg: "bg-[#222222]",
      content: (
        <div className="flex items-center justify-between px-10 h-full text-white">
          <div>
            <h1 className="text-7xl font-extrabold">
              get your meter <br />
              activation code
            </h1>

            <button className="bg-yellow-400 mt-6 px-6 py-3 rounded-full text-black font-semibold
             hover: transition-transform duration-500 ease-in-out hover:scale-110 active:scale-105 hover:bg-yellow-600">
              CLICK HERE
            </button>
          </div>

          <video
            src="video.webm"
            className="w-[400px] h-[450px]  rounded-full "
            autoPlay
            loop
            muted
          />
        </div>
      ),
    },

    {
      id: 5,
      bg: "bg-[#550000]",
      content: (
        <div className="flex flex-row items-center justify-between p-10 h-full text-white">
          <div className="flex flex-col gap-2">
            <h1 className="text-5xl font-extrabold max-w-xl">
              Need info about <br />{" "}
              <span className="text-yellow-600">
                outages/faults <br />
              </span>
              <span className="text-white">in your area?</span>
            </h1>
            <div className="flex flex-col gap-4 ">
              <button
                className="bg-yellow-400 mt-6 px-3 py-3 rounded-full text-black font-semibold 
              hover: transition-transform duration-500 ease-in-out hover:scale-110 active:scale-105 hover:bg-yellow-600"
              >
                CLICK HERE
              </button>
              <h1 className="text-4xl font-bold text-start">
                To find your Network
              </h1>
            </div>
          </div>

          <div className="hidden md:block items-center">
            <div className="w-[550px] h-[250px] bg-white rounded-xl">
              <img src="nepa.webp" alt="" />
            </div>
          </div>
        </div>
      ),
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full h-[500px] relative overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          } ${slide.bg}`}
        >
          {slide.content}
        </div>
      ))}
    </section>
  );
}
