import React from "react";
import logoImg from "./../assets/logoImg.svg";
// Import your own icon files
import Img1 from "./../assets/flightImg.svg";
import Img2 from "./../assets/homeImg.svg";
import Img3 from "./../assets/Img3.svg";
import Img4 from "./../assets/Img4.svg";
import Img5 from "./../assets/Img5.svg";

const Header = () => {
  return (
    <header>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col justify-between items-center gap-4 lg:gap-8">
          <div className="flex items-center w-full lg:w-auto justify-center lg:justify-start">
            <img 
              src={logoImg} 
              className="h-20 sm:h-12 lg:h-20 w-auto transition-all duration-200" 
              alt="Company Logo" 
            />
          </div>

          <div className="text-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500 to-[#8e72e0] w-full max-w-7xl">
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2">
              Hi, Rahul!
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">
              Singapore Itinerary
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white mb-2 sm:mb-3 lg:mb-4">
              4 Days 3 Nights
            </p>
            <div className="flex justify-center items-center">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 px-3 sm:px-4 lg:px-6 py-2 sm:py-3">
                <img 
                  src={Img1} 
                  className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-all duration-200" 
                  alt="Flight" 
                />
                <img 
                  src={Img2} 
                  className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-all duration-200" 
                  alt="Home" 
                />
                <img 
                  src={Img3} 
                  className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-all duration-200" 
                  alt="Star" 
                />
                <img 
                  src={Img4} 
                  className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-all duration-200" 
                  alt="Location" 
                />
                <img 
                  src={Img5} 
                  className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-all duration-200" 
                  alt="Clock" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;