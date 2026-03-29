import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
    const location = useLocation();

    const getNavClass = (path) => {
        const baseClass = "flex flex-col items-center justify-center transition-all px-2 active:scale-95 shiver-effect ";
        if (location.pathname === path) {
            return baseClass + "bg-[#d32f2f] text-[#e5e2e1] skew-x-[-12deg] px-6 py-2 scale-110 shadow-[4px_4px_0px_#e9c400]";
        }
        return baseClass + "text-[#e5e2e1] opacity-60 grayscale hover:opacity-100 hover:text-[#e9c400]";
    };

    return (
        <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center bg-[#131313] h-20 border-t-4 border-[#d32f2f] shadow-[0_-10px_40px_rgba(0,0,0,0.8)] pb-safe px-2">
            <Link to="/" className={getNavClass("/")}>
                <span className="material-symbols-outlined" data-icon="home_max">home_max</span>
                <span className="font-body font-black text-[10px] tracking-widest uppercase">ГЛАВНАЯ</span>
            </Link>
            <Link to="/lookbook" className={getNavClass("/lookbook")}>
                <span className="material-symbols-outlined" data-icon="content_cut">content_cut</span>
                <span className="font-body font-black text-[10px] tracking-widest uppercase">LOOKBOOK</span>
            </Link>
            <Link to="/booking" className={getNavClass("/booking")}>
                <span className="material-symbols-outlined" data-icon="event_available">event_available</span>
                <span className="font-body font-black text-[10px] tracking-widest uppercase">ЗАПИСЬ</span>
            </Link>
        </nav>
    );
};

export default BottomNav;
