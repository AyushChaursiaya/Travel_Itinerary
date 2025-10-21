import React from "react";

const PaymentPlan = () => {
  const paymentDetails = [
    {
      id: 1,
      title: "Total Amount",
      amount: "₹ 9,00,000 for 3 pax (inclusive of GST)",
    },
    {
      id: 2,
      title: "TCS",
      amount: "Not collected",
    },
  ];

  const installments = [
    {
      id: 1,
      name: "Installment 1",
      amount: "₹ 3,50,000",
      dueDate: "Initial Payment",
    },
    {
      id: 2,
      name: "Installment 2",
      amount: "₹ 4,00,000",
      dueDate: "Post Visa Approval",
    },
    {
      id: 3,
      name: "Installment 3",
      amount: "Remaining",
      dueDate: "20 Days Before Departure",
    },
  ];

  const visaDetails = [
    {
      id: 1,
      title: "Visa Type",
      value: "123456",
    },
    {
      id: 2,
      title: "Validity",
      value: "123456",
    },
    {
      id: 3,
      title: "Processing Date",
      value: "123456",
    },
  ];

  return (
    <div className="border-b-2 border-[#817d833a] mb-4">
      <div className="w-full border-b-2 border-[#817d833a] pb-4 mb-8 text-center max-w-6xl mx-auto py-8 px-4">
        <h1 className="text-2xl mb-4 font-semibold text-gray-800">
          <span className="text-[#000000]">Payment </span>
          <span className="text-[#680099]">Plan</span>
        </h1>

        <div className="rounded-2xl p-2 mb-6">
          <div className="space-y-4">
            {paymentDetails.map((payment) => (
              <div
                key={payment.id}
                className="border border-[#690099d0] rounded-lg p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="px-6 py-1 border-r border-[#690099] pr-6">
                    <span className="text-[#000000] font-semibold text-lg">
                      {payment.title}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="text-[#000000] font-medium text-lg">
                      {payment.amount}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <div className="flex gap-1 justify-between">
            <div className="bg-[#f9edff] whitespace-nowrap rounded-2xl overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-[#690099] text-white">
                <div className="p-4 font-semibold text-center">Installment</div>
              </div>

              {/* Table Body */}
              {installments.map((installment) => (
                <div
                  key={installment.id}
                  className="grid grid-cols-3 border-b border-gray-200 last:border-b-0"
                >
                  <div className="p-4 text-center font-medium text-gray-800">
                    {installment.name}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#f9edff] whitespace-nowrap rounded-2xl overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-[#690099] text-white">
                <div className="p-4 font-semibold text-center">Amount</div>
              </div>

              {/* Table Body */}
              {installments.map((installment) => (
                <div
                  key={installment.id}
                  className="grid grid-cols-3 border-b border-gray-200 last:border-b-0"
                >
                  <div className="p-4 text-center font-semibold text-gray-900">
                    {installment.amount}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#f9edff] whitespace-nowrap rounded-2xl overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-[#690099] text-white">
                <div className="p-4 font-semibold text-center">Due Date</div>
              </div>

              {/* Table Body */}
              {installments.map((installment) => (
                <div
                  key={installment.id}
                  className="grid grid-cols-3 border-b border-gray-200 last:border-b-0"
                >
                  <div className="p-4 text-center text-gray-700">
                    {installment.dueDate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl mb-4 text-start font-semibold text-gray-800">
            <span className="text-[#000000]">Visa </span>
            <span className="text-[#680099]">Details</span>
          </h1>

          <div className="bg-white rounded-2xl border border-[#690099d0] p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visaDetails.map((visa) => (
                <div key={visa.id} className="text-center">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">
                    {visa.title}
                  </h3>
                  <p className="text-lg font-semibold text-gray-800">
                    {visa.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 justify-between items-center mb-8">
        <div className="text-4xl font-bold">
          <span className="text-black">PLAN.</span>
          <span className="text-[#680099]">PACK.</span>
          <span className="text-black">GO!</span>
        </div>
        <button className="bg-[#680099] text-white px-36 py-3 rounded-3xl font-semibold hover:bg-[#5a0080] transition duration-200">
          <a
            href="https://www.figma.com/design/8NPgKLryEfGR2N6xo7DeVF/vigovia-task-phase?node-id=127-2&t=A8aFtiS8e2d3bcf4-0"
            className=" cursor-pointer"
          >
            Book Now
          </a>
        </button>
      </div>
    </div>
  );
};

export default PaymentPlan;
