import React from "react";
import Footer from "../components/Footer";

const Gallery: React.FC = () => {
  return (
    <>
      {/* PAGE WRAPPER */}
      <div className="w-full relative -mt-[85px] overflow-x-hidden">
        
        {/* ========================= HERO IMAGE ========================= */}
        <div className="relative w-full h-[400px]">
          <img
            src="/image111.jpg"
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45 z-10"></div>

          {/* HERO TEXT — responsive */}
          <div
            className="
              absolute top-[250px] left-[70px] text-white z-20
              sm:left-1/2 sm:-translate-x-1/2 sm:text-center sm:top-[180px]
            "
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            <div className="mt-[-60px] sm:mt-0 lg:ml-[-1000px] lg:mt-[60px]">
              <h2 className="text-[32px] font-bold leading-[44px] drop-shadow-lg sm:text-[32px] ">
                FORE NEPAL GALLERY
              </h2>
              <p className="text-[24px] mt-2 drop-shadow-md sm:text-[16px] sm:mt-1">
                Explore our epic rides, events, and memories
              </p>
            </div>
          </div>
        </div>

        {/* ========================= PHOTO GALLERY ========================= */}
        <div className="relative w-full min-h-[1600px] mt-[60px]">

          {/* Title */}
          <div
            className="font-[400] font-semibold text-[36px] leading-[44px] mt-[127px] 
             text-center lg:text-center sm:text-[28px]"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            <span className="text-yellow-400">Photo</span>{" "}
            <span className="text-black">Gallery</span>
          </div>

          {/* ================= DESKTOP COLLAGE VERSION ================= */}
          <div className="hidden lg:block w-full">
            <div className="relative max-w-[1354px] mx-auto lg:mt-[-60px]">

              <img src="/image11.jpg" className="absolute top-[80px] left-[10px] w-[546px] h-[430px] object-cover rounded-tl-[14px]" />
              <img src="/image12.jpg" className="absolute top-[80px] left-[570px] w-[788px] h-[428px] object-cover rounded-tr-[14px]" />

              <img src="/image13.jpg" className="absolute top-[530px] left-[8px] w-[304px] h-[436px] object-cover" />
              <img src="/image14.jpg" className="absolute top-[980px] left-[8px] w-[304px] h-[156px] object-cover" />

              <img src="/image1.jpg" className="absolute top-[1160px] left-[8px] w-[546px] h-[460px] object-cover rounded-bl-[14px] " />
              <img src="/image15.jpg" className="absolute top-[1160px] left-[574px] w-[788px] h-[458px] object-cover rounded-br-[14px]" />

              <img src="/image16.jpg" className="absolute top-[530px] left-[332px] w-[706px] h-[608px] object-cover" />
              <img src="/image17.jpg" className="absolute top-[530px] left-[1058px] w-[304px] h-[608px] object-cover" />
            </div>
          </div>

          {/* ================= MOBILE/TABLET GRID VERSION ================= */}
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-4 px-4 mt-20 lg:hidden">
            <img src="/image11.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image12.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image13.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image14.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image1.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image15.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image16.jpg" className="w-full h-auto rounded-lg" />
            <img src="/image17.jpg" className="w-full h-auto rounded-lg" />
          </div>

        </div>

        {/* ========================= VIDEO GALLERY ========================= */}
        <div className="relative w-full min-h-[700px] mt-[-800px] lg:mt-[90px] md:mt-[150px] sm:mt-[150px] ">

          {/* Title */}
          <div
            className="font-[400] font-semibold text-[36px] leading-[44px] mt-[127px] 
             text-center lg:text-center sm:text-[28px]"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            <span className="text-yellow-400">Video</span>{" "}
            <span className="text-black">Gallery</span>
          </div>

          {/* DESKTOP VIDEO LAYOUT */}
          <div className="hidden lg:block w-full mt-[90px] lg:mt-[10px]">
            <div className="relative max-w-[1354px] mx-auto bg-[#2E2E2E] h-[600px] rounded-[8px]">

              <img src="/video.jpg" className="absolute top-[30px] left-[30px] w-[520px] h-[250px] object-cover rounded-[8px]" />
              <div className="absolute top-[40px] left-[690px] w-[620px] text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                <h2 className="text-[24px] mb-[16px]">6th Nepal Riders Meet Morang 2024</h2>
                <p className="text-[18px] opacity-90 leading-[24px]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. Lorem ipsum dolor sit amet
                </p>
              </div>

              <div className="absolute top-[300px] left-[30px] w-[95%] border-t border-[#ADA8A8]"></div>

              <img src="/video.jpg" className="absolute top-[330px] left-[30px] w-[520px] h-[250px] object-cover rounded-[8px]" />
              <div className="absolute top-[340px] left-[690px] w-[620px] text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                <h2 className="text-[24px] mb-[16px]">
                  4th Nepal Riders Meet - Makawanpur, 2022 <br /> Hosted by Hetauda Enfielders
                </h2>
                <p className="text-[18px] opacity-90 leading-[24px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. Lorem ipsum dolor sit amet</p>
              </div>
            </div>
          </div>

          {/* MOBILE/TABLET VIDEO LAYOUT */}
          <div className="lg:hidden px-4 mt-10 space-y-8">
            <div className="bg-[#2E2E2E] p-4 rounded-xl">
              <img src="/video.jpg" className="w-full h-auto rounded-lg" />
              <h2 className="text-[20px] text-white mt-3">6th Nepal Riders Meet Morang 2024</h2>
              <p className="text-white opacity-90 mt-2 text-[15px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. Lorem ipsum dolor sit amet
              </p>
            </div>

            <div className="bg-[#2E2E2E] p-4 rounded-xl">
              <img src="/video.jpg" className="w-full h-auto rounded-lg" />
              <h2 className="text-[20px] text-white mt-3">
                4th Nepal Riders Meet - Makawanpur, 2022
              </h2>
              <p className="text-white opacity-90 mt-2 text-[15px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. Lorem ipsum dolor sit amet
              </p>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
};

export default Gallery;
