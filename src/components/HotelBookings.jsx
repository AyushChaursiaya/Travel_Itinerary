import React from "react";

const HotelBookings = () => {
  const bookingsData = [
    {
      id: 1,
      city: "Singapore",
      checkIn: "24/02/2024",
      checkOut: "26/02/2024",
      nights: 2,
      hotelName: "Super Townhouse Oak",
      hotelDescription: "Vashi formerly Blue Diamond",
    },
    {
      id: 2,
      city: "Singapore",
      checkIn: "24/02/2024",
      checkOut: "26/02/2024",
      nights: 2,
      hotelName: "Super Townhouse Oak",
      hotelDescription: "Vashi formerly Blue Diamond",
    },
    {
      id: 3,
      city: "Singapore",
      checkIn: "24/02/2024",
      checkOut: "26/02/2024",
      nights: 2,
      hotelName: "Super Townhouse Oak",
      hotelDescription: "Vashi formerly Blue Diamond",
    },
    {
      id: 4,
      city: "Singapore",
      checkIn: "24/02/2024",
      checkOut: "26/02/2024",
      nights: 2,
      hotelName: "Super Townhouse Oak",
      hotelDescription: "Vashi formerly Blue Diamond",
    },
    {
      id: 5,
      city: "Singapore",
      checkIn: "24/02/2024",
      checkOut: "26/02/2024",
      nights: 2,
      hotelName: "Super Townhouse Oak",
      hotelDescription: "Vashi formerly Blue Diamond",
    },
  ];

  const notes = [
    "All Hotels Are Tentative And Can Be Replaced With Similar.",
    "Breakfast Included For All Hotel Stays.",
    "All Hotels Will Be 3★ And Above Category.",
    "A maximum occupancy of 2 people/room is allowed in most hotels.",
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pt-10">
      <div className="pb-2 mb-4 text-start">
        <h1 className="text-2xl font-semibold text-gray-800">
          <span className="text-[#000000]">Hotel </span>
          <span className="text-[#680099]">Bookings</span>
        </h1>
      </div>

      <div className="flex gap-1 overflow-x-auto">
        <div className="flex-1 min-w-[120px]">
          <div className="bg-[#321e5d] rounded-t-2xl px-4 py-3 text-center">
            <h2 className="text-white font-bold">City</h2>
          </div>
          <div className="bg-[#e3e3e3] rounded-b-2xl">
            {bookingsData.map((booking, index) => (
              <div
                key={booking.id}
                className={`px-4 py-3 text-center ${
                  index !== bookingsData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } min-h-[80px] flex items-center justify-center`}
              >
                <p className="text-[#565c66]">{booking.city}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-[120px]">
          <div className="bg-[#321e5d] rounded-t-2xl px-4 py-3 text-center">
            <h2 className="text-white font-bold">Check In</h2>
          </div>
          <div className="bg-[#e3e3e3] rounded-b-2xl">
            {bookingsData.map((booking, index) => (
              <div
                key={booking.id}
                className={`px-4 py-3 text-center ${
                  index !== bookingsData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } min-h-[80px] flex items-center justify-center`}
              >
                <p className="text-[#565c66]">{booking.checkIn}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-[120px]">
          <div className="bg-[#321e5d] rounded-t-2xl px-4 py-3 text-center">
            <h2 className="text-white font-bold">Check Out</h2>
          </div>
          <div className="bg-[#e3e3e3] rounded-b-2xl">
            {bookingsData.map((booking, index) => (
              <div
                key={booking.id}
                className={`px-4 py-3 text-center ${
                  index !== bookingsData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } min-h-[80px] flex items-center justify-center`}
              >
                <p className="text-[#565c66]">{booking.checkOut}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-[80px]">
          <div className="bg-[#321e5d] rounded-t-2xl px-4 py-3 text-center">
            <h2 className="text-white font-bold">Nights</h2>
          </div>
          <div className="bg-[#e3e3e3] rounded-b-2xl">
            {bookingsData.map((booking, index) => (
              <div
                key={booking.id}
                className={`px-4 py-3 text-center ${
                  index !== bookingsData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } min-h-[80px] flex items-center justify-center`}
              >
                <p className="text-[#565c66]">{booking.nights}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-[200px]">
          <div className="bg-[#321e5d] rounded-t-2xl px-4 py-3 text-center">
            <h2 className="text-white font-bold">Hotel Name</h2>
          </div>
          <div className="bg-[#e3e3e3] rounded-b-2xl">
            {bookingsData.map((booking, index) => (
              <div
                key={booking.id}
                className={`px-4 py-3 text-center ${
                  index !== bookingsData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } min-h-[80px] flex flex-col items-center justify-center`}
              >
                <p className="text-[#565c66] font-medium whitespace-nowrap">
                  {booking.hotelName}
                </p>
                <p className="text-[#565c66] text-sm whitespace-nowrap">
                  {booking.hotelDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-[#bababa] pb-4 mb-6 text-start">
        <div className="mt-8 space-y-4 text-center">
          {notes.map((note, index) => (
            <div key={index} className="flex items-start space-x-3">
              <span className="text-sm font-medium text-gray-900 min-w-[20px]">
                {index + 1}.
              </span>
              <p className="text-sm text-gray-700">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelBookings;
