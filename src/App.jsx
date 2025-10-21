import "./index.css";
import React from "react";
import Header from "./components/Header";
import TravelDetails from "./components/TravelDetails";
import CompanyHeader from "./components/CompanyHeader";
import FlightSummary from "./components/FlightSummary";
import HotelBookings from "./components/HotelBookings";
import ImportantNotes from "./components/ImportantNotes";
import ScopeOfService from "./components/ScopeOfService";
import InclusionSummary from "./components/InclusionSummary";
import CompanyHeaderNoLine from "./components/CompanyHeaderNoLine";
import ActivityTable from "./components/ActivityTable";
import PaymentPlan from "./components/PaymentPlan";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="flex flex-col justify-center p-1 items-center">
        <TravelDetails />
        <CompanyHeader />
        <FlightSummary />
        <HotelBookings />
        <CompanyHeader />
        <ImportantNotes />
        <ScopeOfService />
        <InclusionSummary />
        <CompanyHeaderNoLine />
        <ActivityTable />
        <CompanyHeaderNoLine />
        <PaymentPlan />
        <CompanyHeaderNoLine />
      </div>
    </div>
  );
}

export default App;
