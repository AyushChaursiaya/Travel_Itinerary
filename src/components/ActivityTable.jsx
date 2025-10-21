import React from "react";

const ActivityTable = () => {
  const inclusionData = [
    {
      city: "Rio de Janeiro",
      activity: "Christ the Redeemer & Sugarloaf Mountain",
      type: "Nature/Sightseeing",
      timeRequired: "2-3 Hours",
      comments: "",
    },
    {
      city: "Sydney",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Nature/Sightseeing",
      timeRequired: "2-3 Hours",
      comments: "",
    },
    {
      city: "Paris",
      activity: "Eiffel Tower & Seine River Cruise",
      type: "Sightseeing",
      timeRequired: "3-4 Hours",
      comments: "",
    },
    {
      city: "Tokyo",
      activity: "Sensoji Temple & Tokyo Skytree",
      type: "Cultural/Sightseeing",
      timeRequired: "3-4 Hours",
      comments: "",
    },
    {
      city: "New York",
      activity: "Statue of Liberty & Ellis Island",
      type: "Historical/Sightseeing",
      timeRequired: "4-5 Hours",
      comments: "",
    },
  ];

  const columns = [
    { key: "city", title: "City", className: "flex-1" },
    { key: "activity", title: "Activity", className: "flex-2" },
    { key: "type", title: "Type", className: "flex-1" },
    { key: "timeRequired", title: "Time Required", className: "flex-1" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pt-10 px-4">
      <div className="border-b border-gray-200 pb-4 mb-8 text-start">
        <h1 className="text-2xl font-semibold text-gray-800">
          <span className="text-[#000000]">Activity </span>
          <span className="text-[#680099]">Table</span>
        </h1>
      </div>

      <div className="flex gap-1 justify-between">
        {columns.map((column) => (
          <div
            key={column.key}
            className={`${column.className} bg-[#e3e3e3] rounded-2xl overflow-hidden`}
          >
            <div className="bg-[#321e5d] px-4 py-4 text-center">
              <h2 className="text-white font-bold text-lg">{column.title}</h2>
            </div>

            <div>
              {inclusionData.map((item, index) => (
                <div
                  key={index}
                  className={`min-h-[80px] flex items-center justify-center ${
                    index !== inclusionData.length - 1
                      ? "border-b border-gray-300"
                      : ""
                  } px-4 py-3`}
                >
                  <p
                    className={`text-[#3e3b40] font-semibold text-center text-base ${
                      column.key === "activity" ? "px-5" : ""
                    }`}
                  >
                    {item[column.key]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-b-2 border-[#dedede] pb-4 my-8 text-start">
        <h1 className="text-3xl font-semibold text-gray-800 mb-2">
          <span className="text-[#000000]">Terms and </span>
          <span className="text-[#680099]">Conditions</span>
        </h1>
        <span>
          <a href="#" className="text-[#146cb4] underline cursor-pointer">
            View all terms and conditions
          </a>
        </span>
      </div>
    </div>
  );
};

export default ActivityTable;