import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ADMIN_ID, getUser } from '../../utils/tg';

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const user = getUser();
    
    const getLinkClass = (path) => {
        const baseClass = "uppercase tracking-tighter text-3xl transition-all duration-150 font-headline active:scale-95 shiver-effect ";
        if (location.pathname === path) {
            return baseClass + "text-[#e9c400] skew-x-[-10deg] underline decoration-4 underline-offset-4";
        }
        return baseClass + "text-[#e5e2e1] opacity-80 hover:bg-[#d32f2f] hover:text-[#131313] hover:skew-x-[-6deg]";
    };

    return (
        <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#131313] bg-opacity-95 backdrop-blur-md shadow-[0_10px_30px_rgba(223,16,20,0.2)]">
            <div className="flex items-center gap-4">
                <span 
                    className="material-symbols-outlined text-[#ffb4aa] cursor-pointer md:hidden active:scale-95 shiver-effect" 
                    onClick={() => alert("Меню в разработке!")}
                    data-icon="menu">menu</span>
                <Link to="/" className="font-headline text-4xl italic font-black text-[#d32f2f] hover:text-[#e9c400] transition-all skew-x-[-6deg] uppercase tracking-tighter active:scale-95 shiver-effect">BRBR_SHOP</Link>
            </div>
            
            <div className="hidden md:flex gap-8 items-center skew-x-[-6deg]">
                <Link to="/" className={getLinkClass("/")}>ГЛАВНАЯ</Link>
                <Link to="/lookbook" className={getLinkClass("/lookbook")}>LOOKBOOK</Link>
                <Link to="/booking" className={getLinkClass("/booking")}>ЗАПИСЬ</Link>
            </div>
            
            <div className="flex items-center gap-4">
                <div 
                    onClick={() => {
                        if (user?.id === ADMIN_ID) {
                            navigate('/admin');
                        } else {
                            alert(`Личный кабинет мятежника ${user?.first_name || ''} в разработке!`);
                        }
                    }}
                    className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border-2 border-primary-container flex items-center justify-center cursor-pointer hover:bg-primary-container group transition-all active:scale-95 shiver-effect">
                    {/* FIXED: Added user?. check to prevent crash */}
                    {user?.photo_url ? (
                        <img src={user.photo_url} className="w-full h-full object-cover" alt="Profile" />
                    ) : (
                        <span className="material-symbols-outlined text-primary-container group-hover:text-white transition-colors" data-icon="person">person</span>
                    )}
                </div>
                {user?.id === ADMIN_ID && (
                    <Link to="/admin" className="text-tertiary-container hover:text-tertiary">
                        <span className="material-symbols-outlined text-3xl" data-icon="settings">settings</span>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Header;
