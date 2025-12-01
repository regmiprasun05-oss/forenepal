import React from "react";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const events = [
  {
    img: "/Rectangle 53.jpg",
    title: "Nepal Riders Meet – Manang 2025",
    subtitle: "Pokhara Ride From KTM to Phewa Lake",
    time: "7:00 am - 8:00 am",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "Aug\n-\n15",
  },
  {
    img: "/Rectangle 53.jpg",
    title: "Lorem ipsum dolor sit ame",
    subtitle: "Pokhara Ride From KTM to Phewa Lake",
    time: "7:00 am - 8:00 am",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "Nov\n-\n22",
  },
  {
    img: "/image 5.jpg",
    title: "Lorem ipsum dolor sit ame",
    subtitle: "Pokhara Ride From KTM to Phewa Lake",
    time: "7:00 am - 8:00 am",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    date: "Jan\n-\n27",
  },
];

const history = [
  {
    img: "/Rectangle 53.jpg",
    text: "2017 – The inaugural NRM was held in West Nepal, Bardia District ( Thunder in the Jungle ) initiated by FORE Nepal at Tiger Tops Karnali Lodge (Feb 10-12), with 170 riders from Nepal & beyond.",
    reverse: true,
  },
  {
    img: "/Rectangle 53.jpg",
    text: "2018 – The second edition took place in East Nepal, Sunsari District ( Thunder in the East ) at Rajsaha Community Forest, drawing 210 riders from Nepal & beyond.",
    reverse: false,
  },
  {
    img: "/Rectangle 53.jpg",
    text: "2019 – The third edition was excellently hosted by Royal Rhino Riders Motorcycle Club in Chitwan District ( Thunder with Rhinos ) at Sita Devi Community Forest, with 220 riders from Nepal & beyond.",
    reverse: true,
  },
  {
    img: "/Rectangle 53.jpg",
    text: "2022- After a pause due to COVID-19, the fourth edition took place in Makawanpur District ( Rumble in Hetauda ) at Tapoban, Hetauda, with 155 riders, gracefully hosted by Hetauda Enfielders Makawanpur Motorcycle Club.",
    reverse: false,
  },
  {
    img: "/Rectangle 53.jpg",
    text: "2023 – The fifth edition was held at Holiday Camp, Tangcharra, in Mustang District ( Into the Wind ) attracting 350 riders from Nepal, Bhutan, and India, 2600m above sea level.",
    reverse: true,
  },
  {
    img: "/Rectangle 53.jpg",
    text: "2024 – The sixth edition was in Morang District ( Exotic East ) at Rajarani Taal, Letang, with 300 riders participating.",
    reverse: false,
  },
];

const Home: React.FC = () => {
  return (
    <div className="w-full overflow-x-hidden"> {/* Added overflow-x-hidden */}

      {/* HERO SECTION */}
      <section className="w-full relative -mt-31 z-0">
        <div className="w-full overflow-hidden h-[600px] md:h-[600px] sm:h-[420px] relative">
          <img src="/image111.jpg" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/45" />
        </div>
      </section>

      {/* HERO TITLE OVERLAY */}
      <div
        className="
          absolute z-20 text-left
          top-[150px] left-[20px]
          md:top-[240px] md:left-[40px]
          lg:top-[280px] lg:left-[60px]
          max-w-[70%] sm:max-w-[70%] md:max-w-[45%] lg:max-w-[30%]
          px-4 md:px-0
        "
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        <h2 className="text-[48px] font-bold leading-[100%] text-white drop-shadow-lg sm:text-[32px]">
          LOREM IPSUM
        </h2>

        <p className="text-white mt-2 drop-shadow-md font-medium text-[18px] leading-[24px] sm:text-[15px] sm:leading-[20px]">
          The third edition was excellently hosted by Royal Rhino Riders Motorcycle Club in Chitwan District ( Thunder with Rhinos ) at Sita Devi Community Forest, with 220 riders from Nepal & beyond.
        </p>
      </div>

      {/* UPCOMING EVENTS HEADER */}
      <section className="text-center mt-16 px-4 sm:px-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
        <h2 className="text-[36px] font-semibold leading-[100%] text-gray-900 sm:text-3xl">
          Featured <span className="text-yellow-400">Upcoming Events</span>
        </h2>
        <p className="text-lg text-black-700 mt-4 max-w-6xl mx-auto font-normal sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut labore et dolore magna aliqua.
        </p>
      </section>

      {/* EVENTS LIST */}
      <section className="max-w-6xl mx-auto mt-14 space-y-16 relative px-4 sm:px-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
        {events.map((e, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start relative">
            <img src={e.img} className="w-full h-64 object-cover rounded-xl sm:h-56 sm:text-[18px]" />

            <div className="relative sm:pt-4">
              <span
                className="
                  block whitespace-pre-line text-left
                  text-[18px]
                  text-[#716F6F] leading-[100%] font-normal mb-2
                  ml-0 sm:ml-0 md:ml-0
                  lg:-ml-[400px] xl:-ml-[520px] 2xl:-ml-[620px]
                  sm:text-[20px] md:text-[22px] lg:text-[24px]
                "
                style={{ fontFamily: 'Prociono, sans-serif' }}
              >
                {e.date}
              </span>

              <h3 className="text-xl font-semibold sm:text-lg lg:mt-[-70px]">{e.title}</h3>
              <p className="text-lg mt-1 font-medium sm:text-base">{e.subtitle}</p>
              <p className="text-sm mt-1 font-normal">{e.time}</p>
              <p className="text-sm text-black-700 mt-3 font-normal sm:text-[13px]">
                {e.desc}
              </p>

              <div className="border-t-2 border-gray-300 my-4 sm:my-3"></div>

              <div className="flex flex-col sm:flex-row sm:justify-between items-start gap-3 mt-6 sm:mt-3 lg:mt-[50px]">
                <Link to="/event-detail" className="text-sm text-gray-500 hover:underline font-medium">
                  View Event Details →
                </Link>
                <button className="bg-[#F8C508] text-sm rounded-lg px-4 py-1 font-medium hover:brightness-90">
                  Register Now
                </button>
              </div>
            </div>

            <div className="border-t border-gray-400 mt-6 md:hidden"></div>
          </div>
        ))}
      </section>

      {/* EVENT HISTORY */}
      <section className="bg-[#2E2E2E] text-white py-20 mt-28 px-4 sm:px-6 max-w-full sm:max-w-[900px] lg:max-w-[1100px] mx-auto rounded-[8px]"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        <h2 className="text-4xl font-semibold text-center mb-16 sm:text-3xl">
          Event <span className="text-yellow-400">History</span>
        </h2>

        <div className="max-w-6xl mx-auto space-y-16">
          {history.map((h, i) => (
            <div key={i} className="relative">
              <div className={`flex flex-col md:flex-row gap-40 items-center ${h.reverse ? "md:flex-row-reverse" : ""}`}>
                <img src={h.img} className="w-full md:w-1/2 h-40 rounded-lg object-cover sm:h-36" />
                <p className="text-gray-300 text-base leading-relaxed md:w-1/2 font-normal sm:text-[15px]">
                  {h.text}
                </p>
              </div>
              <div className="border-t-2 border-gray-500 my-8"></div>
            </div>
          ))}
        </div>

        <p className="text-gray-300 text-center mt-16 max-w-4xl mx-auto font-normal sm:text-[15px]">
          The 7th Edition of Nepal Riders Meet 2025, dubbed ( Thrill Unlimited ) will be hosted by the Motor Horse Motorcycle Club from April 15th to 18th. The event, marking the club’s 25th anniversary, will take place in the scenic Manang District over 3 nights and 4 days, offering riders an exciting adventure and celebration.
        </p>
      </section>

      {/* FORE NEPAL */}
      <section className="max-w-6xl mx-auto mt-24 px-4 sm:px-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
        <h2 className="text-4xl font-semibold text-center mb-12 sm:text-3xl">
          <span className="text-yellow-400">FORE</span> Nepal
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <img src="/Rectangle 56.jpg" className="w-full h-[670px] object-cover rounded-xl sm:h-[490px]" />
          <div className="space-y-6 text-black text-[16px] leading-relaxed font-normal tracking-tight sm:text-[15px]">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum..The 7th Edition of Nepal Riders Meet 2025, dubbed ( Thrill Unlimited ) will be hosted by the Motor Horse Motorcycle Club from April 15th to 18th</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. uptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. laborum..The 7th Edition of Nepal Riders Meet 2025, dubbed ( Thrill Unlimited ) will be hosted by the Motor Horse Motorcycle Club from April 15th to 18th.</p>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="bg-[#2E2E2E] mt-24 py-16 rounded-xl px-4 sm:px-6 max-w-[1100px] mx-auto">

        <h2 className="font-semibold text-4xl text-center text-white mb-12 sm:text-3xl">
          PHOTO <span className="text-yellow-400">GALLERY</span>
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="flex flex-col relative">
            <svg width="0" height="0">
              <clipPath id="clip1" clipPathUnits="objectBoundingBox">
                <polygon points="0,0 1,0 1,1 0.53,1 0.53,0.7 0,0.7" />
              </clipPath>
            </svg>

            <div
              className="w-full h-[210px] sm:h-[190px] overflow-hidden rounded-lg"
              style={{ clipPath: "url(#clip1)" }}
            >
              <img src="/image 7.jpg" className="w-full h-full object-cover" />
            </div>

            <div className="relative w-full">
              <div className="w-[50%] h-[234px] sm:h-[180px] overflow-hidden rounded-lg -mt-[45px]">
                <img src="/Rectangle 56.jpg" className="w-full h-full object-cover" />
              </div>

              <div
                className="
                  absolute top-[10px]
                  left-[52%] sm:left-[52%] md:left-[53%] lg:left-[51%] xl:left-[52%]
                  w-[48%] h-[180px] sm:h-[125px] md:h-[120px] lg:h-[135px] xl:h-[135px]
                  overflow-hidden rounded-lg
                "
              >
                <img src="/Rectangle 53.jpg" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="w-full h-[448px] overflow-hidden rounded-lg sm:h-[330px]">
              <img src="/Rectangle 56.jpg" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="w-full h-[184px] overflow-hidden rounded-lg sm:h-[140px]">
              <img src="/Rectangle 53.jpg" className="w-full h-full object-cover" />
            </div>
            <div className="w-full h-[250px] overflow-hidden rounded-lg sm:h-[185px]">
              <img src="/Rectangle 53.jpg" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
