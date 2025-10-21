import React from "react";

const FlightSummary = () => {
  const flights = [
    {
      id: 1,
      date: "Thu 10 Jan'24",
      airline: "Air India (AX-123)",
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
    },
    {
      id: 2,
      date: "Thu 10 Jan'24",
      airline: "Air India (AX-123)",
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
    },
    {
      id: 3,
      date: "Thu 10 Jan'24",
      airline: "Air India (AX-123)",
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
    },
    {
      id: 4,
      date: "Thu 10 Jan'24",
      airline: "Air India (AX-123)",
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pt-4 md:pt-6 lg:pt-10 px-3 sm:px-6 lg:px-8">
      <div className="border-b border-[#6900996b] pb-3 md:pb-4 mb-4 md:mb-6">
        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 md:mb-6 text-gray-800">
          <span className="text-[#000000]">Flight </span>
          <span className="text-[#680099]">Summary</span>
        </h1>

        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {flights.map((flight, index) => (
            <div
              key={flight.id}
              className="border border-[#690099d0] rounded-lg p-2 sm:p-3 md:p-4"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
                <div className="w-full sm:w-[auto] flex sm:block justify-between items-center sm:px-4 md:px-6 md:pr-8 lg:pr-20 py-1">
                  <div className="border-r-0 sm:border-r border-[#690099] pr-0 sm:pr-3">
                    <span className="text-xs sm:text-sm md:text-base font-medium text-[#000000]">
                      {flight.date}
                    </span>
                  </div>
                </div>

                <div className="flex-1 w-full sm:w-auto flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-center gap-1 sm:gap-4">
                  <p className="text-xs sm:text-sm md:text-base font-medium text-[#000000]">
                    Fly {flight.airline}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 font-semibold">
                    From {flight.from} To {flight.to}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-[#4e50537c] text-xs sm:text-sm py-3 md:py-4">
          <strong>Note:</strong> All flights include meals, seat choice
          (excluding XL), and 20kg/25Kg checked baggage.
        </p>
      </div>
    </div>
  );
};

export default FlightSummary;