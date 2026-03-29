import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getWebApp } from './utils/tg';

// Components
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import BottomNav from './components/Layout/BottomNav';

// Pages
import Home from './pages/Home';
import Booking from './pages/Booking';
import Lookbook from './pages/Lookbook';
import Admin from './pages/Admin';

const App = () => {
    useEffect(() => {
        const tg = getWebApp();
        if (tg) {
            tg.ready();
            tg.expand();
            tg.headerColor = "#131313";
            tg.backgroundColor = "#131313";
        }
    }, []);

    return (
        <div className="grain-overlay-wrapper min-h-screen bg-background text-on-background">
            <div className="grain-overlay fixed inset-0 z-[100] pointer-events-none"></div>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/lookbook" element={<Lookbook />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>
            <Footer />
            <BottomNav />
        </div>
    );
};

export default App;
