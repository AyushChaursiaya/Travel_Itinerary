import React from "react";
import logoImg from "./../assets/logoImg.svg";

const CompanyHeaderNoLine = () => {
  const companyInfo = {
    name: "Vigovia tech pvt. ltd",
    address: {
      line1: "Registered Office: Hd-109 Cinnabar Hills,",
      line2: "Links Business Park, Karnataka, India.",
    },
    contact: {
      phone: "+91-9504061112",
      email: "utkarsh@vigovia.com",
      cin: "U79110KA2024PTC191890",
    },
  };

  return (
    <header className="w-full">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-gray-900 mb-2 truncate">
              {companyInfo.name}
            </h1>
            <div className="text-sm text-gray-700">
              <p>{companyInfo.address.line1}</p>
              <p>{companyInfo.address.line2}</p>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-700 mb-1">
              <strong className="font-semibold">Phone:</strong>{" "}
              {companyInfo.contact.phone}
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <strong className="font-semibold">Email:</strong>{" "}
              {companyInfo.contact.email}
            </p>
            <p className="text-sm text-gray-700">
              <strong className="font-semibold">CIN:</strong>{" "}
              {companyInfo.contact.cin}
            </p>
          </div>

          <div className="w-40 h-20 flex-shrink-0 flex items-center justify-center">
            <img
              src={logoImg}
              alt="Vigovia Logo"
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default CompanyHeaderNoLine;
