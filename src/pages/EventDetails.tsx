import React from "react";
import Footer from "../components/Footer";

const EventsDetail: React.FC = () => {
  return (
    <div className=" flex flex-col w-full overflow-x-hidden">
  <main className="flex-1 w-full flex flex-col items-center">
        {/* Hero Image Section */}
        <section className="w-full max-w-[1340px] mt-10 px-4 sm:px-0">
          <div className="w-full h-[496px] sm:h-[400px] xs:h-[250px] rounded-2xl shadow-md overflow-hidden">
            <img
              src="/image444.jpg"
              alt="Event Detail"
              className="w-full h-full object-cover"
            />
          </div>

          <h1
            className="mt-6 text-black text-3xl sm:text-2xl xs:text-xl"
            style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}
          >
            Nepal Riders Meet – Manang 2025
          </h1>

          <p
            className="mt-4 text-black text-base sm:text-sm xs:text-xs leading-6 sm:leading-5 lg:text-[18px]"
            style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
          >
            Nepal Riders’ Meet ( NRM ) is an annual social event, the first of its kind, hosted by different Royal Enfield motorcycle clubs in Nepal under the banner of FORE Nepal. The idea is to draw Enfield, Classic and Vintage riders, who share the joy of riding, to this annual event that promotes motorcycle culture, lifestyles and support local tourism. Additionally, riders leisurely embark on their personal journeys to reach the venue where BYOT (Bring Your Own Tent) is adopted.
          </p>
        </section>

        {/* Event Container */}
        <section
          className="w-full max-w-[1340px] rounded-lg bg-[#2E2E2E] mt-10 px-4 sm:px-6 py-6 sm:py-10 relative flex flex-col sm:flex-row gap-6"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          <div className="flex-1">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
              <span className="text-yellow-400">Event</span> Detail
            </h2>

            <ul className="list-disc text-white space-y-3 text-base sm:text-lg leading-6 sm:leading-7 pl-5">
              <li>
                Event Duration (Registration opens)<br />
                From May 15 to May 21, 2025 – 7 days of unity & road adventure
              </li>
              <li>
                Route & Map:<br />
                A powerful journey across Nepal.<br />
                Route:<br /> Jhapa ➝ Chitwan ➝ Pokhara ➝ Manang
              </li>
              <li>
                Total Participants:<br />
                150+ Riders
              </li>
              <li>
                Locations Covered:<br />
                Jhapa, Chitwan, Pokhara, Dhangadhi
              </li>
              <li>
                Total KM Covered:<br />
                ~1000 KM across Nepal
              </li>
            </ul>

            <div className="mt-5">
              <button className="w-full sm:w-[400px] md:w-[500px] lg:w-[600px] h-[40px] rounded-[12px] bg-[#FFD700] border border-black shadow-md text-black hover:opacity-90 transition">
                Register Now
              </button>
            </div>
          </div>

          <div className="flex-1 relative sm:ml-6">
            <img
              src="/image555.jpg"
              alt="Event Illustration"
              className="w-full sm:w-[615px] h-auto sm:h-[422px] rounded-[8px] shadow-md object-cover"
            />
            <div
              className="absolute top-4 left-0 sm:top-[20px] sm:left-[40px] w-auto sm:w-[300px] rounded-[6px] p-3 text-black"
              style={{ fontFamily: "Nunito, sans-serif", fontWeight: 400, fontSize: "16px" }}
            >
              Local (Nepalese): NPR.8500/-  
              <br />
              SAARC Nations: INR.5500/-  
              <br />
              Other Nations: USD 70/-
            </div>
          </div>
        </section>
      </main>

      {/* Footer fixed at bottom */}
      <footer className="w-full">
        <Footer />
      </footer>

    </div>
  );
};

export default EventsDetail;
