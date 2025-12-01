import React, { useState } from "react";
import Footer from "../components/Footer";

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    let newErrors: any = {};

    if (!form.name.trim()) newErrors.name = "Full Name is required";
    if (!form.email.trim()) newErrors.email = "Email Address is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Form submitted successfully!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col w-full relative -mt-[85px] overflow-x-hidden">
<main className="flex-grow">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-[400px]">
        <img
          src="/image111.jpg"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45 z-10"></div>

        <div
          className="absolute top-[210px] left-[100px] sm:top-[150px] sm:left-1/2 sm:-translate-x-1/2 text-white drop-shadow-lg z-20 text-left sm:text-center lg:ml-[-500px] lg:mt-[80px]"
          style={{ fontFamily: "Nunito, sans-serif" }}
        >
          <h1 className="text-[48px] sm:text-[32px] font-bold leading-[52px]">
            Get in Touch
          </h1>
          <p className="text-[24px] sm:text-[16px] mt-2 opacity-90">
            We're riders, changemakers, and listeners. Let’s connect.
          </p>
        </div>
      </div>

      {/* ================= BOXES & FORM ================= */}
      <div className="w-full bg-gray-200 px-4 sm:px-6 md:px-10 py-10 mt-10">
        <div className="max-w-[1354px] mx-auto">

          {/* Title */}
          <h2
            className="text-[36px] sm:text-[28px] font-semibold leading-[100%] mb-8 text-center sm:text-left"
            style={{ fontFamily: "Nunito, sans-serif" }}
          >
            Contact <span className="text-yellow-400">Information</span>
          </h2>

          {/* Boxes + Form Row */}
          <div className="flex flex-col lg:flex-row items-start gap-10">

            {/* Left Side Boxes */}
            <div className="flex flex-col gap-6 lg:ml-0 w-full lg:w-[463px]">
              {[
                {
                  name: "Mr. Mohan Gurung",
                  title: "The President",
                  org: "Motor Horse Motorcycle Club",
                  cell: "+977 984-1938621",
                },
                {
                  name: "Mr. Amar Gurung",
                  title: "The Treasurer",
                  org: "Motor Horse Motorcycle Club",
                  cell: "+977 980-3848077",
                },
                {
                  name: "Sunil Manandhar (Diamond)",
                  title: "President",
                  org: "FORE Nepal",
                  cell: "+977 984-1301501",
                },
                {
                  name: "Mr. GAUCHAN SAKIL (Shaq)",
                  title: "The Secretary",
                  org: "FORE Nepal",
                  cell: "+977 986-3539833",
                },
              ].map((person, i) => (
                <div
                  key={i}
                  className="w-full h-[144px] bg-white rounded-lg flex flex-col items-center justify-center px-6 text-center shadow-[0px_0px_30px_8px_#00000040]"
                >
                  <p className="text-black text-[18px] sm:text-[16px] leading-[100%]" style={{ fontFamily: "Nunito, sans-serif" }}>
                    {person.name}<br />
                    {person.title}<br />
                    {person.org}<br />
                    Cell: {person.cell}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Side Form */}
            <form
              onSubmit={handleSubmit}
              className="w-full lg:w-[662px] h-auto lg:h-[650px] bg-white rounded-lg p-6 sm:p-4 flex flex-col border border-[#00000066] shadow-md lg:ml-[160px]"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              <h2 className="text-2xl sm:text-xl font-semibold mb-6 text-gray-800 text-center lg:text-left">
                Send Us a Message
              </h2>

              <label className="font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="border p-2 rounded w-full mt-1"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

              <label className="font-medium text-gray-700 mt-4">Email Address</label>
              <input
                type="email"
                placeholder="your email@example.com"
                className="border p-2 rounded w-full mt-1"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

              <label className="font-medium text-gray-700 mt-4">Subject</label>
              <input
                type="text"
                placeholder="Subject of your message"
                className="border p-2 rounded w-full mt-1"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
              {errors.subject && <p className="text-red-500 text-sm">{errors.subject}</p>}

              <label className="font-medium text-gray-700 mt-4">Message</label>
              <textarea
                placeholder="Tell us about your inquiry..."
                className="border p-2 rounded w-full mt-1 h-32 resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}

              <button
                type="submit"
                className="mt-6 bg-yellow-500 text-black p-3 rounded hover:bg-yellow-600 border border-[#2E2E2E] shadow-[0px_4px_4px_0px_#00000040]"
              >
                Send Message
              </button>
            </form>

          </div>
        </div>
      </div>

      {/* ================= FIND US MAP ================= */}
      <div className="relative w-full flex justify-center mt-50 px-4 h-[500px] lg:h-[800px] sm:h-[650px]">
        <div className="max-w-[1354px] w-full h-auto bg-[#2E2E2E] rounded-lg flex flex-col items-center pt-[90px] text-center px-4 sm:px-6">
          <h2 className="font-semibold font-[400] text-[48px] sm:text-[32px] mb-2 text-white"
              style={{ fontFamily: 'Nunito, sans-serif' }}>
            <span className="text-yellow-400">Find</span> Us
          </h2>
          <p className="font-prociono font-[400] text-[24px] sm:text-[16px] text-white mb-6"
             style={{ fontFamily: 'Nunito, sans-serif' }}>
            Located in the heart of Kathmandu, Rabibhawan
          </p>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.123456789!2d85.323456789!3d27.700123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19c123456789%3A0xabcdef123456789!2sRabibhawan%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1699999999999"
            className="w-full sm:h-[300px] md:h-[400px] lg:h-[528px] rounded-lg border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
</main>
      {/* ================= FOOTER ================= */}
      <footer className="w-full mt-10">
  <Footer />
</footer>

    </div>
  );
};

export default Contact;
