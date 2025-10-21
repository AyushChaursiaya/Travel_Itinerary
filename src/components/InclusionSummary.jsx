import React from "react";

const InclusionSummary = () => {
  const inclusionData = [
    {
      category: "Flight",
      count: 2,
      details: "All Flights Mentioned",
      status: "Awaiting Confirmation",
      comments: "",
    },
    {
      category: "Tourist Tax",
      count: 2,
      details: "Airport To Hotel - Hotel To Attractions - Day Trips if Any",
      status: "Awaiting Confirmation",
      comments: "",
    },
    {
      category: "Hotel",
      count: 2,
      details: "All Hotel Transfers",
      status: "Included",
      comments: "",
    },
  ];

  return (
    <div className="w-full border-b border-[#575458ad] max-w-6xl mx-auto pt-10 pb-5">
      <div className="pb-4 mb-2 mt-6 text-start">
        <h1 className="text-2xl font-semibold text-gray-800">
          <span className="text-[#000000]">Inclusion </span>
          <span className="text-[#680099]">Summary</span>
        </h1>
      </div>

      <div className="flex gap-1 justify-between">
        <div className="flex-1 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Category</h2>
          </div>

          <div>
            {inclusionData.map((item, index) => (
              <div
                key={index}
                className={`min-h-[120px] flex flex-col items-center justify-center ${
                  index !== inclusionData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } p-4`}
              >
                <div className="flex items-center justify-center space-x-3 mb-2">
                  <p className="text-[#321e5d] font-semibold text-center text-lg">
                    {item.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Count</h2>
          </div>

          <div>
            {inclusionData.map((item, index) => (
              <div
                key={index}
                className={`min-h-[120px] flex flex-col items-center justify-center ${
                  index !== inclusionData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } p-4`}
              >
                <div className="flex items-center justify-center space-x-3 mb-2">
                  <p className="text-[#321e5d] font-semibold text-center text-lg">
                    {item.count}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-2 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4  text-center">
            <h2 className="text-white font-bold text-lg">Details</h2>
          </div>

          <div>
            {inclusionData.map((item, index) => (
              <div
                key={index}
                className={`min-h-[120px] flex items-center justify-center ${
                  index !== inclusionData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } p-4`}
              >
                <div className="text-center">
                  <p className="text-[#565c66] font-semibold text-base mb-2">
                    {item.details}
                  </p>
                  {item.comments && (
                    <p className="text-[#565c66] text-sm leading-relaxed mt-2">
                      {item.comments}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Status / Comments</h2>
          </div>

          <div>
            {inclusionData.map((item, index) => (
              <div
                key={index}
                className={`min-h-[120px] flex flex-col items-center justify-center ${
                  index !== inclusionData.length - 1
                    ? "border-b border-gray-300"
                    : ""
                } p-4`}
              >
                <div
                  className={`px-4 py-2 rounded-full text-[#5e5a61] font-semibold text-base whitespace-nowrap mb-3`}
                >
                  {item.status}
                </div>

                {item.comments && (
                  <p className="text-[#565c66] text-sm text-center leading-relaxed">
                    {item.comments}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 ">
        <p className="font-bold text-base">
          Transfer Policy(Refundable Upon Claim)
        </p>
        <p className="text-[#5e5a61]">
          If any transfer is delayed beyond 15 minutes, customers may book an
          app-based or radio taxi and claim a refund for that specific leg.
        </p>
      </div>
    </div>
  );
};

export default InclusionSummary;
