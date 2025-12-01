import React, { useState } from "react";
import Footer from "../components/Footer";

interface Participant {
  registration: string;
  name: string;
  country: string;
  club: string;
  tshirt: string;
  status: string;
}

const data: Participant[] = [
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025416", name: "RAJBIN BOGATI", country: "Nepal", club: "Golimandu", tshirt: "L-44", status: "paid" },
  { registration: "NRM2025415", name: "Satya raj tamang", country: "Nepal", club: "Solo Rider", tshirt: "M-38", status: "pending" },
  { registration: "NRM2025414", name: "Rachana Sharma", country: "Nepal", club: "", tshirt: "XXL-50", status: "paid" },
  { registration: "NRM2025371", name: "Akash thapa", country: "Bhutan", club: "Druk Southerners MC", tshirt: "XXL-50", status: "paid" },
  // ...rest of participants
];

const Participants: React.FC = () => {
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("");

  const filteredData = data.filter((participant) => {
    if (!filterBy) return true;
    const value =
      filterBy === "name"
        ? participant.name
        : filterBy === "country"
        ? participant.country
        : participant.club;
    return value.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="w-full relative -mt-[85px] overflow-x-hidden">

      {/* Hero Section */}
      <div className="relative w-full h-[400px]">
        <img
          src="/image111.jpg"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45 z-10"></div>
        <div
          className="absolute top-[210px] sm:top-[130px] xs:top-[90px] left-[100px] sm:left-1/2 sm:-translate-x-1/2 text-white drop-shadow-lg z-20 text-left sm:text-center"
          style={{ fontFamily: "Nunito, sans-serif" }}
        >
          <h1 className="text-[48px] sm:text-[32px] xs:text-[24px] font-bold leading-[52px] sm:leading-[36px] xs:leading-[28px] lg:ml-[-1000px] lg:mt-[100px] ml-[-40px]">
            PARTICIPANT LIST
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-[1354px] mx-auto mt-16 px-4 sm:px-6">

        {/* Meet the Riders Title */}
        <h2 className="text-center text-black font-semibold text-[36px] sm:text-[28px] xs:text-[22px] font-[400] mb-10"
            style={{ fontFamily: 'Nunito, sans-serif' }}>
          Meet <span className="text-yellow-400">the Riders</span>
        </h2>

        {/* Container after title */}
        <div className="bg-[#2E2E2E] rounded-lg p-6 sm:p-10 overflow-x-auto">

          {/* Search + Filter Container */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4 sm:gap-0 relative">

            {/* Search Input */}
            <input
              type="text"
              placeholder="🔍Search by Registration Name, Country or Club"
              className="w-full max-w-[1000px] sm:flex-1 p-3 rounded-md border border-gray-300 text-black text-sm sm:text-base bg-white font-poppins placeholder:font-poppins"
              style={{ fontFamily: 'Nunito, sans-serif' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Dropdown Filter */}
            <select
              className="w-full sm:w-[192px] p-3 rounded-md border border-gray-300 text-black text-sm sm:text-base bg-white font-poppins"
              style={{ fontFamily: 'Nunito, sans-serif' }}
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
            >
              <option value="" disabled>Select</option>
              <option value="name">Name</option>
              <option value="country">Country</option>
              <option value="club">Club</option>
            </select>
          </div>

          {/* Participants Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse bg-white text-black font-poppins shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-lg text-sm sm:text-base">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3 text-left rounded-tl-lg">Registration No.</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Country</th>
                  <th className="p-3 text-left">Club</th>
                  <th className="p-3 text-left">T-shirt</th>
                  <th className="p-3 text-left rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((participant, index) => (
                  <tr
                    key={index}
                    className={`${index % 2 === 0 ? "bg-white-100" : ""} hover:bg-gray-300`}
                  >
                    <td className="p-2 sm:p-3">{participant.registration}</td>
                    <td className="p-2 sm:p-3">{participant.name}</td>
                    <td className="p-2 sm:p-3">{participant.country}</td>
                    <td className="p-2 sm:p-3">{participant.club}</td>
                    <td className="p-2 sm:p-3">{participant.tshirt}</td>
                    <td className="p-2 sm:p-3">
                      <div
                        className="rounded-lg flex items-center justify-center text-black px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[12px]"
                        style={{
                          backgroundColor: "#D9D9D9",
                          borderRadius: "8px",
                          fontFamily: "Nunito, sans-serif",
                        }}
                      >
                        {participant.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="w-full mt-16">
        <Footer />
      </div>

    </div>
  );
};

export default Participants;
