import React from "react";

const ScopeOfService = () => {
  const servicesData = [
    {
      service: "Flight Tickets And Hotel Vouchers",
      details: "Delivered 3 Days Post Full Payment",
    },
    {
      service: "Web Check-In",
      details: "Boarding Pass Delivery Via Email/WhatsApp",
    },
    {
      service: "Support",
      details: "Chat Support – Response Time: 4 Hours",
    },
    {
      service: "Cancellation Support",
      details: "Provided",
    },
    {
      service: "Trip Support",
      details: "Response Time: 5 Minutes",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pt-10">
      <div className="pb-2 mb-2 text-start">
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="text-[#000000]">Scope Of </span>
          <span className="text-[#680099]">Service</span>
        </h1>
      </div>

      <div className="flex gap-1 justify-between">
        <div className="flex-1 max-w-sm bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Service</h2>
          </div>

          <div>
            {servicesData.map((item, index) => (
              <div
                key={index}
                className={`min-h-[80px] flex items-center justify-center ${
                  index !== servicesData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                }`}
              >
                <div className="flex items-center justify-center space-x-3 px-4">
                  <p className="text-[#321e5d] font-semibold text-center text-base">
                    {item.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Details</h2>
          </div>

          <div>
            {servicesData.map((item, index) => (
              <div
                key={index}
                className={`min-h-[80px] flex items-center justify-center ${
                  index !== servicesData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                }`}
              >
                <div className="flex items-center justify-center space-x-3 px-4">
                  <p className="text-[#5e5a61] text-center text-base leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScopeOfService;
