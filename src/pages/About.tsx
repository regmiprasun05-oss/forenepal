import React from "react";
import Footer from "../components/Footer";
                               
const About: React.FC = () => {
  return (
    <div className="w-full relative -mt-[85px]  overflow-x-hidden">

      {/* Hero Section */}
      <div className="relative w-full h-[400px]">
        <img
          src="/image111.jpg"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45 z-10"></div>
        <div
  className="absolute text-white font-bold drop-shadow-lg z-20
             top-[200px] sm:top-[180px] md:top-[200px] lg:top-[230px]
             left-[20px] sm:left-[40px] md:left-[60px] lg:left-[100px]
             text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px]"
  style={{ fontFamily: "Nunito, sans-serif" }}
>
  ABOUT US
</div>
            
      </div>

     {/* Main Title */}
<h1
 className="font-[400] font-semibold text-[36px] leading-[44px] mt-[127px] 
             text-center lg:text-center sm:text-[28px]"
  style={{ fontFamily: "Nunito, sans-serif" }} >
  

  <span className="text-yellow-400">FORE</span> Nepal (Friends of Royal Enfield)
</h1>

{/* Images and Text Section */}
<div className="flex flex-col lg:flex-row lg:items-start gap-8 mt-[132px] px-4 lg:px-0 max-w-[1400px] mx-auto">

  {/* Images Column */}
  <div className="relative flex flex-col w-full lg:w-auto gap-6">
    
    {/* First Image */}
    <img
      src="/Rectangle 63.jpg"
      className="w-[351px] h-[343px] rounded-[8px] object-cover mt-[-110px] lg:ml-[20px]  lg:mt-[-90px] lg:h-[340px] sm:w-[280px] sm:h-[260px]"
    />

    {/* Second Image */}
    <img
      src="/Rectangle 63.jpg"
      className="w-[345px] h-[342px] rounded-[8px] object-cover lg:ml-[310px] lg:mt-[-220px] lg:mt-6 lg:h-[330px] sm:w-[280px] sm:h-[260px]"
    />

  </div>

  {/* Text Column */}
  <div
 className="relative lg:w-[629px] text-[16px] leading-[1.7] text-black space-y-4 sm:w-full sm:px-4 lg:ml-30 mt-6 lg:mt-[-90px]" style={{ fontFamily: "Nunito, sans-serif" }} >
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.FORE Nepal ( Friends of Royal Enfield ) is a united motorcycling non- profit organisation that brings together Royal Enfield, Vintage and classic riders in promote two-wheel adventure tourism in Nepal and to support social cause. Since it’s inception in 2009 AD, the group has been organising motor biker’s events, joy rides, charity rides and has also actively participated in awareness campaigns throughout Nepal. the group has been organising motor biker’s events, joy rides, charity rides.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. Lorem ipsum dolor sit amet, consectetur adipiscing elit sit amet, consectetur adipiscing elitelit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit. et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elitelit.</p>
  </div>

</div>

      {/* FLAGSHIP EVENTS */}
      <div
       className="relative w-full max-w-[1100px] bg-[#2E2E2E] rounded-[8px] p-6 flex flex-col gap-5 mt-12 text-white mx-auto
       sm:px-4 md:px-6 lg:max-w-[1450px]"

        style={{ fontFamily: "Nunito, sans-serif" }}
      >
        <h2 className="font-prociono text-[36px] font-[400] font-semibold text-center mb-5 sm:text-[28px]">
          FLAGSHIP <span className="text-yellow-400">EVENTS</span>
        </h2>

        <img
         src="/image 10.jpg"
          className="w-full sm:w-full md:w-[90%] lg:w-[120%] 
             h-[500px] lg:h-[600px] sm:h-[250px] 
             object-cover rounded-[8px] shadow-[0_0_27px_10px_#00000099] mx-auto"
/>


        <div className="flex flex-col relative space-y-4 sm:space-y-2">
  <h3 className="text-white text-[18px] sm:text-[16px] md:text-[18px]">
    Enfield Rendezvous & Poker Run
  </h3>
  <p className="text-white text-[18px] sm:text-[14px] md:text-[18px]">
    In collaboration with Sacred Summits (P) Ltd., FORE Nepal been organizing the annual “Enfield Rendezvous & Poker Run” since April 2009. The event provides an opportunity to Royal Enfield and Classic bike enthusiasts to come together once a year to swap bike riding stories, share the road with fellow local and international riders in this fun event and celebrate the Nepali New Year in style.
  </p>

  <h3 className="text-white text-[18px] sm:text-[16px] md:text-[18px]">
    World Tourism Day Rides
  </h3>
  <p className="text-[18px] sm:text-[14px] md:text-[18px]">
    FORE Nepal has been promoting motorbike tourism in Nepal by organizing motorcycle rides/events<br /> on world tourism day i.e. September 27).
  </p>

  <ul className="list-disc ml-[20px] sm:ml-[16px] text-[18px] sm:text-[14px] md:text-[18px] space-y-1">
    <li>Wild West Nepal Ride (2011)</li>
    <li>Jiri Encounter Ride (2011)</li>
    <li>Exotic East Nepal Ride (2012)</li>
    <li>Trout Route, Kakani (2013)</li>
    <li>Kodari Border Ride (2014)</li>
  </ul>


          <img
           src="/image9.jpg"
           className="object-cover rounded-[8px] ml-auto shadow-lg
             lg:w-[40%] lg:mt-[-190px] lg:ml-auto lg:mr-0
             sm:h-[200px] sm:mt-[-150px]"
/>
        </div>
      </div>
      
      {/* INTERNATIONAL RIDES */}
      <h2
        className="w-full text-[36px] font-semibold font-[400] text-center mb-5 mt-20 sm:text-[28px]"
        style={{ fontFamily: "Nunito, sans-serif" }}
      >
        INTERNATIONAL <span className="text-yellow-400">RIDES</span>
      </h2>

      <div
        className="max-w-[1500px]
    mx-auto
    flex flex-row justify-between gap-10 mt-12 
    px-4
    lg:flex-col lg:gap-6"
        style={{ fontFamily: "Nunito, sans-serif" }}
      >
        {/* Left Text */}
        <div
          className=" max-w-[800px] w-full
      text-[18px] leading-[1.6] text-black space-y-4
      sm:text-[14px]
      px-2"
        >
          <h3 className="text-[24px] font-semibold sm:text-xl lg:text-[18px]">Lord Buddha Circuit Ride, 2012</h3>
         <p className="text-[24px] sm:text-[14px] mb-6 lg:text-[18px]">Lumbini, Nepal - Sarnath - Bodhgaya – Kushinagar India</p>

         <h3 className="text-[24px] font-semibold mt-4 sm:text-xl lg:text-[18px]">Ride to BOBMC Rider Mania and North East Riders Meet</h3>
         <p className="text-[24px] sm:text-[14px] lg:text-[18px]">BOBMC Ridermania is an annual motorcycling event held in India owned by Brotherhood of<br />Bulleteers Motorcycling Consortium — a common forum that brings all Enfield Rider clubs in<br /> the world.</p>
           
        <div className="ml-[10px] sm:ml-[16px]">
  <p className="text-[24px] sm:text-[14px] mb-2 lg:ml-[-16px] lg:text-[18px]">
    FORE Nepal organized numerous long distance rides to attend various motorcycling events in<br /> India.
  </p>

  <ul className="list-disc ml-[20px] space-y-2 text-[24px] sm:text-[14px] lg:text-[18px]">
   <li>BOBMC Rider Mania, Shillong, India (2013)</li>
    <li>Royal Enfield Rider Mania, Goa, India (2013 & 2015)</li>
    <li>BOBMC Rider Mania, Chennai, India (2014)</li>
    <li>BOBMC Rider Mania, Chandigarh, India (2015)</li>
    <li>NERM (North East Riders Meet), Assam, India (2015)</li>
    <li>BOBMC Rider Mania, Nagpur, India (2016)</li>
    <li>NERM, Shillong, India (2016)</li>
    <li>NERM in Arunachal Pradesh, India (2017)</li>
    <li>BOBMC Rider Mania, Bangalore, India (2017)</li>
    <li>NERM, Sikkim, India (2018)</li>
    <li>BOBMC Rider Mania, Pune, India (2018)</li>
    <li>NERM, Mizoram, India (2019)</li>
    <li>BOBMC Rider Mania, Udaipur, India (2019)</li>
    <li>BOBMC Rider Mania, Hyderabad, India (2022)</li>
    <li>BOBMC Rider Mania, Shillong, India (2023)</li>
    <li>NERM, Assam, India (2023)</li>

  </ul>
</div>


          <p className="sm:text-[14px] text-[24px] lg:text-[18px]">NB: The 18th BOBMC Rider Mania 2020 (Chalo Nepal) was proudly hosted by FORE Nepal at<br /> Pame, Pokhara taking it to the international platform for the first time.</p>
        </div>

       {/* Right Images */}
<div className="relative w-full h-[420px] sm:h-[500px] md:h-[550px] lg:h-[600px] mt-6 lg:mt-0">
  <img
    src="/Subtract.jpg"
    className="absolute rounded-[8px] object-cover z-20
      w-[90%] sm:w-[85%] md:w-[80%] lg:w-[700px]
      h-[100%] sm:h-[480px] md:h-[520px] lg:h-[600px]
      top-0 left-1/2 transform -translate-x-1/2
      lg:ml-[400px] lg:mt-[-990px]"
    style={{ clipPath: "url(#clip1)" }}
  />

  <img
    src="/Subtract (1).jpg"
    className="absolute rounded-[8px] object-cover z-20
      w-[90%] sm:w-[85%] md:w-[80%] lg:w-[710px]
      h-[100%] sm:h-[450px] md:h-[500px] md:mt-[45px] lg:h-[550px]
      top-60 left-1/2 transform -translate-x-1/2
      lg:ml-[400px] lg:mt-[-890px]"
    style={{ clipPath: "url(#clip2)" }}
  />
</div>

      </div>

     <div
  className="
    bg-[#2E2E2E] rounded-[8px] mt-10 p-10 text-white space-y-6
    mx-auto                       /* centers it always */
    max-w-[1450px]               /* safe max width */
    w-full                       /* responsive */
    px-6 md:px-4                 /* inner padding */
    lg:mt-[-400px]               /* keep your original vertical offset */
  "
  style={{ fontFamily: 'Nunito, sans-serif' }}
>

        <h2 className="text-[36px] font-semibold text-center sm:text-[28px]">
          BIKERS WITH <span className="text-yellow-400">A CAUSE</span>
        </h2>

        <h3 className="font-prociono text-[24px] mt-5 sm:text-[20px] lg:text-[18px]">School Maintenance Project</h3>
        <ul className="list-disc ml-5 sm:ml-4 sm:text-[14px] space-y-1 lg:text-[18px]">
          <li>FORE Nepal Constructed and installed four toilets in Shree Nawa Durga Bhawani Basic School, Kakani- 6, Nuwakot for basic hygiene and sanitary purpose in the aftermath of the earthquake in 2015 initiated by close motorbiking friends around the world.</li>
          <li>FORE Nepal organized the maintenance of Shree Durga Dudheshwori Primary School located at the remote southern hill of Lalitpur district in 2018. The school was renovated by the local government following the earthquake of 2015. In 2018, FORE Nepal supported the school by putting a false ceiling roof and painting the entire school. The classroom walls were also decorated with artwork with support from the art class students of DAV school.</li>
        </ul>

        <div className="flex flex-col md:flex-row items-start gap-6 max-w-6xl mx-auto mt-6">
          <div className="md:w-1/2">
            <img
              src="/image222.jpg"
              className="w-full h-[290px] rounded-lg object-cover shadow-lg lg:ml-[-110px] lg:mt-[50px] sm:h-[220px]"
            />
          </div>
          <div className="md:w-1/2 sm:text-[14px]">
            <h3 className="font-prociono text-[24px] mt-2 sm:text-[20px] lg:text-[18px]">Post-Earthquake Relief Work</h3>
            <ul className="list-disc ml-5 space-y-1 sm:text-[14px] lg:text-[18px]">
              <li>Members of FORE Nepal came together to provide relief to those affected.</li>
              <li>Distributed tarpaulins, tents, blankets, mattress, food and basic medical supplies to the residents of Dubachaur, Sindhupalchowk.</li>
              <li>
                Greater needs were realized
                <ul className="list-disc ml-4 space-y-1 sm:text-[14px] lg:text-[18px]">
                  <li>Construction of VDC health post in Dubachaur</li>
                  <li>Provide access to clean drinking water</li>
                  <li>Address sanitary problems</li>
                </ul>
              </li>
              <li>Led to the genesis of the project “7.6 Life to Dubachaur and beyond”.</li>
            </ul>
          </div>
        </div>

        <h3 className="font-prociono text-[24px] mt-5 sm:text-[20px] lg:text-[18px]">Global Hand Washing Campaign</h3>
        <ul className="list-disc ml-5 space-y-1 sm:text-[14px] lg:text-[18px]">
          <li>Supporting UNICEF’s global hand washing campaign since 2011.</li>
          <p>"SABUN PANI HATH, SADHAI SATH"</p>
        </ul>

        <h3 className="font-prociono text-[24px] mt-5 sm:text-[20px] lg:text-[18px]">Parkinson’s Awareness Ride</h3>
        <ul className="list-disc ml-5 space-y-1 sm:text-[14px] lg:text-[18px]">
          <li>In 2018, riders from FORE Nepal completed Mechi-Mahakali Challenge Ride via the<br /> east-west highway of Nepal spreading awareness about Parkinson’s disease.</li>
        </ul>

        <h3 className="font-prociono text-[24px] mt-5 sm:text-[20px] lg:text-[18px]">Flood Relief</h3>
        <ul className="list-disc ml-5 space-y-1 sm:text-[14px] lg:text-[18px]">
          <li>Organized a relief support in southern Chitwan in 2017.</li>
          <li>The team collected and dispatched basic food items, clothes and medicines to<br /> Eastern Terai Hospital for distribution to about 200 households in the flood affected<br /> areas.</li>
        </ul>

        <div className="md:w-1/2 flex justify-end mt-6 lg:ml-[700px]">
          <img
            src="/image333.jpg"
            className="w-full h-[415px] rounded-lg object-cover shadow-lg sm:h-[260px] lg:h-[370px] lg:mt-[-400px]"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full mt-10">
        <Footer />
      </div>

    </div>
  );
};

export default About;