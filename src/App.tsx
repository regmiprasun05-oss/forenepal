import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Participants from "./pages/ParticipantsList";
import EventsDetail from "./pages/EventDetails";



function App() {
   return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/participants" element={<Participants />} />
             <Route path="/event-detail" element={<EventsDetail />} />
          </Routes>
        </div>  
      </div>
    </Router>
  );
}

export default App;