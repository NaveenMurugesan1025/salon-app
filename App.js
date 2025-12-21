import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Services from "./Components/Services";
import Booking from "./Components/Booking";
import Admin from "./Components/Admin";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/admin" element={<Admin />} />
        </Routes>
      <Footer />
      <span style={{ display: "none" }} id="booking-deleted-message">Booking deleted successfully</span>
      <style>{`
        body {
          margin: 10;
          font-family: Arial, sans-serif;
          background-color: #ccc8c8ff;
          align-items: center;
          justify-content: center;
          text-align: center;
           }
      `}</style>
    </>
  );
}

export default App;
