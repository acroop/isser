import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.tsx";
import About from "./pages/About.tsx";
import Causes from "./pages/Causes.tsx";
import Contact from "./pages/Contact.tsx";
import Donate from "./pages/Donate.tsx";
import Forms from "./pages/Forms.tsx";
import Gallery from "./pages/Gallery.tsx";
import Membership from "./pages/Membership.tsx";
import Programs from "./pages/Programs.tsx";
import Events from "./pages/Events";
import Archives from "./pages/Archives";
import Awards from "./pages/Awards.tsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/causes" element={<Causes />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/donate" element={<Donate />} />
      <Route path="/forms" element={<Forms />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/events" element={<Events />} />
      <Route path="/archives" element={<Archives />} />
      <Route path="/awards" element={<Awards />} />
      <Route path="/membership" element={<Membership />} />
      <Route path="/programs" element={<Programs />} />
    </Routes>
  );
}