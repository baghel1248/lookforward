import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DonationModal from './components/DonationModal';

import HomePage from './pages/HomePage';
import LiveMediaPage from './pages/LiveMediaPage';
import AboutPage from './pages/AboutPage';
import FocusPage from './pages/FocusPage';
import ProgramsPage from './pages/ProgramsPage';
import StoriesPage from './pages/StoriesPage';
import EventsPage from './pages/EventsPage';
import UsefulLinksPage from './pages/UsefulLinksPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import ContactPage from './pages/ContactPage';
import DonatePage from './pages/DonatePage';

// Scroll to top helper on page navigation
function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

export default function App() {
  const [donateOpen, setDonateOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar onOpenDonate={() => setDonateOpen(true)} />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage onOpenDonate={() => setDonateOpen(true)} />} />
            <Route path="/live-media" element={<LiveMediaPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/focus" element={<FocusPage />} />
            <Route path="/programs" element={<ProgramsPage onOpenDonate={() => setDonateOpen(true)} />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/useful-links" element={<UsefulLinksPage />} />
            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/donate" element={<DonatePage />} />
          </Routes>
        </main>

        <Footer onOpenDonate={() => setDonateOpen(true)} />

        {/* Global Donation Modal */}
        <DonationModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
      </div>
    </Router>
  );
}
