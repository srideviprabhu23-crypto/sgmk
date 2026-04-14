import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services as Courses } from "./components/Services";
import { Features } from "./components/Features";
import { Colleges } from "./components/Colleges";
import { Team } from "./components/Team";
import { Placements } from "./components/Placements";
import { Stats } from "./components/Stats";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { LeadFormModal } from "./components/LeadFormModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onEnroll={openModal} />
      <main>
        <Hero onEnroll={openModal} />
        <About />
        <Courses />
        <Features />
        <Colleges />
        <Team />
        <Placements />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <LeadFormModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
