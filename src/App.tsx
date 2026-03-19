import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Usluge } from './pages/Usluge';
import { Klijenti } from './pages/Klijenti';
import { Kontakt } from './pages/Kontakt';
import { Portfolio } from './pages/Portfolio';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[var(--color-paper)]">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/usluge" element={<Usluge />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/klijenti" element={<Klijenti />} />
            <Route path="/kontakt" element={<Kontakt />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
