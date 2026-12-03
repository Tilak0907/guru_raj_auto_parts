import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import DoorstepSection from './components/DoorstepSection';
import RepairShowcase from './components/RepairShowcase';
import AutoPartsSection from './components/AutoPartsSection';
import ClientsSection from './components/ClientsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('Alternators & Charging Systems');

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection onSelectService={setSelectedTopic} />
        <DoorstepSection />
        <RepairShowcase />
        <AutoPartsSection onRequestPart={setSelectedTopic} />
        <ClientsSection />
        <ContactSection
          serviceTopic={selectedTopic}
          onServiceTopicChange={setSelectedTopic}
        />
      </main>
      <Footer />
    </div>
  );
}
