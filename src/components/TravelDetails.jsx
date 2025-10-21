import React from "react";
import card1Img from "./../assets/card1Img.svg";
import card2Img from "./../assets/card2Img.svg";
import card3Img from "./../assets/card3Img.svg";
import card4Img from "./../assets/card4Img.svg";

const itineraryData = [
  {
    day: "Day 1",
    image: card1Img,
    date: "27th November",
    title: "Arrival In Singapore & City Exploration",
    activities: {
      morning: [
        "Arrive in Singapore. Transfer From Airport To Hotel.",
        "Check into Your Hotel.",
      ],
      afternoon: ["Visit Marina Bay Sands Sky Park (2-3 Hours)."],
      evening: [
        "Optional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.",
        "Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours).",
      ],
    },
  },
  {
    day: "Day 2",
    image: card2Img,
    date: "28th November",
    title: "Singapore City Excursion",
    activities: {
      morning: ["Full day city tour exploring cultural districts."],
      afternoon: ["Visit Chinatown and Little India."],
      evening: ["Riverside dinner cruise."],
    },
  },
  {
    day: "Day 3",
    date: "29th November",
    image: card3Img,
    title: "Gardens By The Bay + Marina Bay",
    activities: {
      morning: ["Explore Flower Dome and Cloud Forest."],
      afternoon: ["Visit ArtScience Museum."],
      evening: ["Light show at Gardens by the Bay."],
    },
  },
  {
    day: "Day 4",
    date: "30th November",
    image: card4Img,
    title: "Sentosa Island Adventure",
    activities: {
      morning: ["Beach activities at Siloso Beach."],
      afternoon: ["Universal Studios Singapore."],
      evening: ["Cable car ride and farewell dinner."],
    },
  },
];

const TravelDetails = () => {
  return (
    <div className="max-w-6xl w-full mx-auto p-4 sm:p-6">
      <div className="p-6 mb-6 border border-[#531c9c] rounded-3xl bg-white">
        <div className="flex flex-col sm:flex-row flex-wrap justify-between gap-4 sm:gap-6">
          <div className="text-center sm:text-left">
            <label className="text-sm font-medium text-gray-600">
              Departure From
            </label>
            <p className="font-medium text-gray-800">Mumbai</p>
          </div>
          <div className="text-center sm:text-left">
            <label className="text-sm font-medium text-gray-600">
              Departure:
            </label>
            <p className="font-medium text-gray-800">31/10/2025</p>
          </div>
          <div className="text-center sm:text-left">
            <label className="text-sm font-medium text-gray-600">
              Arrival:
            </label>
            <p className="font-medium text-gray-800">01/11/2025</p>
          </div>
          <div className="text-center sm:text-left">
            <label className="text-sm font-medium text-gray-600">
              Destination:
            </label>
            <p className="font-medium text-gray-800">Singapore</p>
          </div>
          <div className="text-center sm:text-left">
            <label className="text-sm font-medium text-gray-600">
              No. Of Travellers:
            </label>
            <p className="font-medium text-gray-800">4</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {itineraryData.map((itinerary, index) => (
          <div 
            key={index}
            className="border-b border-[#a2a8b1] p-6 transition-shadow duration-300"
          >
            <div className="block lg:hidden">
              <div className="flex flex-col items-center justify-between mb-4">
                <h3 className="text-md bg-[#311d5c] rounded-xl text-white px-4 py-2 font-semibold">
                  {itinerary.day}
                </h3>
                <p className="text-lg font-semibold text-gray-800">
                  {itinerary.date}
                </p>
              </div>

              <div className="text-center mb-6">
                <img
                  src={itinerary.image}
                  alt={`${itinerary.title} itinerary`}
                  className="w-full max-w-xs mx-auto h-32 object-contain rounded-lg mb-4"
                />
                <p className="text-xl font-bold text-[#311d5c]">
                  {itinerary.title}
                </p>
              </div>

              <div className="relative">
                {Object.entries(itinerary.activities).map(([time, activities], timeIndex) => (
                  <div key={time} className="flex items-start last:mb-0">
                    <div className="flex flex-col items-center mr-4">
                      <div className="w-4 h-4 rounded-full border-2 border-[#202020] shadow-md bg-white"></div>
                      {timeIndex < Object.keys(itinerary.activities).length - 1 && (
                        <div className="w-[0.20rem] h-24 bg-[#0d4fdde8] mt-0"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-black mb-3 capitalize">{time}</h4>
                      <ul className="space-y-2">
                        {activities.map((activity, activityIndex) => (
                          <li 
                            key={activityIndex} 
                            className="text-[#000000d7] text-sm pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[#311d5c] before:font-bold"
                          >
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex gap-6">
              <div className="flex">
                <h3 className="text-md w-16 bg-[#311d5c] rounded-2xl flex text-white text-center items-center justify-center font-semibold transform py-1">
                  <span className="-rotate-90">{itinerary.day}</span>
                </h3>
              </div>

              <div className="flex-shrink-0 w-48 flex-1 flex-col items-center text-center">
                <img
                  src={itinerary.image}
                  alt={`${itinerary.title} itinerary`}
                  className="w-full h-32 object-contain rounded-lg mb-4"
                />
                <p className="text-lg font-semibold text-gray-800">
                  {itinerary.date}
                </p>
                <p className="text-xl font-bold text-[#311d5c] mt-2">
                  {itinerary.title}
                </p>
              </div>

              <div className="flex-1">
                <div className="relative">
                  <div className="flex items-start mb-0">
                    <div className="flex flex-col items-center mr-4">
                      <div className="w-4 h-4 rounded-full mt-1 border-2 border-[#202020] shadow-md"></div>
                      <div className="w-[0.2rem] h-20 bg-[#0d4fdde8] mt-0"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-black mb-3">Morning</h4>
                      <ul className="space-y-2 list-disc ml-8">
                        {itinerary.activities.morning.map((activity, index) => (
                          <li key={index} className="text-[#000000d7] text-sm">
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-start mb-0">
                    <div className="flex flex-col items-center mr-4">
                      <div className="w-4 h-4 rounded-full border-2 border-[#202020] shadow-md"></div>
                      <div className="w-[0.2rem] h-20 bg-[#0d4fdde8] mt-0"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-black">Afternoon</h4>
                      <ul className="space-y-2 list-disc ml-8">
                        {itinerary.activities.afternoon.map((activity, index) => (
                          <li key={index} className="text-[#000000d7] text-sm">
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex flex-col items-center mr-4">
                      <div className="w-4 h-4 rounded-full border-2 border-[#202020] shadow-md"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-black">Evening</h4>
                      <ul className="space-y-2 list-disc ml-8">
                        {itinerary.activities.evening.map((activity, index) => (
                          <li key={index} className="text-[#000000d7] text-sm">
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TravelDetails;