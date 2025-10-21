import React from "react";

const ImportantNotes = () => {
  const notesData = [
    {
      point: "Airlines Standard Policy",
      details:
        "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
    },
    {
      point: "Flight/Hotel Cancellation",
      details:
        "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
    },
    {
      point: "Trip Insurance",
      details:
        "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
    },
    {
      point: "Hotel Check-In & Check Out",
      details:
        "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
    },
    {
      point: "Visa Rejection",
      details:
        "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pt-10">
      <div className="pb-2 mb-4 text-start">
        <h1 className="text-2xl font-semibold text-gray-800">
          <span className="text-[#000000]">Important </span>
          <span className="text-[#680099]">Notes</span>
        </h1>
      </div>

      <div className="flex gap-1 justify-between">
        <div className="flex-1 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Point</h2>
          </div>

          <div>
            {notesData.map((note, index) => (
              <div
                key={index}
                className={`min-h-[100px] flex items-center justify-center ${
                  index !== notesData.length - 1 ? "border-b border-gray-300" : ""
                }`}
              >
                <p className="text-[#321e5d] font-semibold text-center text-lg px-4">
                  {note.point}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-2 bg-[#e3e3e3] rounded-2xl overflow-hidden">
          <div className="bg-[#321e5d] px-6 py-4 text-center">
            <h2 className="text-white font-bold text-lg">Details</h2>
          </div>

          <div>
            {notesData.map((note, index) => (
              <div
                key={index}
                className={`min-h-[100px] flex items-center justify-center ${
                  index !== notesData.length - 1 ? "border-b border-gray-300" : ""
                }`}
              >
                <p className="text-[#565c66] text-center text-base leading-relaxed px-4">
                  {note.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportantNotes;