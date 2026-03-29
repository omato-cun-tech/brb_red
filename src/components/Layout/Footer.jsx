import React from 'react';

const Footer = () => (
    <footer className="w-full py-12 px-6 relative overflow-hidden bg-[#131313] border-t-2 border-[#353534] pb-24 md:pb-12">
        <div className="absolute top-0 left-0 w-full h-8 bg-surface-container transform -skew-y-1 -translate-y-4"></div>
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 max-w-7xl mx-auto relative z-10">
            <div className="max-w-xs">
                <span className="text-[#e9c400] font-headline text-4xl mb-4 block italic uppercase tracking-tighter">BRBR_SHOP</span>
                <p className="font-body text-xs text-[#e5e2e1]/50 uppercase tracking-widest leading-relaxed">ГДЕ СТРАСТЬ ВСТРЕЧАЕТСЯ СО СТАЛЬЮ. СУВЕРЕННЫЙ ВЫБОР КАЖДОГО МУЖЧИНЫ.</p>
            </div>
            <div className="flex flex-wrap gap-8">
                <div className="flex flex-col gap-2">
                    <span className="font-headline text-xl text-primary tracking-widest uppercase mb-2">КОНТАКТЫ</span>
                    <span className="text-white font-medium text-sm font-body">УЛ. МЯТЕЖНАЯ, 13</span>
                    <span className="text-white font-medium text-sm font-body">+7 (666) 000-00-00</span>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="font-headline text-xl text-primary tracking-widest uppercase mb-2">СОЦСЕТИ</span>
                    <div className="flex gap-4">
                        <a className="text-[#e5e2e1]/50 hover:text-[#d32f2f] hover:tracking-[0.1em] transition-all duration-300 font-body uppercase text-xs font-bold active:scale-95 shiver-effect" href="#">VK</a>
                        <a className="text-[#e5e2e1]/50 hover:text-[#d32f2f] hover:tracking-[0.1em] transition-all duration-300 font-body uppercase text-xs font-bold active:scale-95 shiver-effect" href="#">TG</a>
                        <a className="text-[#e5e2e1]/50 hover:text-[#d32f2f] hover:tracking-[0.1em] transition-all duration-300 font-body uppercase text-xs font-bold active:scale-95 shiver-effect" href="#">YT</a>
                    </div>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 relative z-10">
            <p className="text-[10px] text-[#e5e2e1]/30 font-body uppercase tracking-widest">© 2024 СУВЕРЕННЫЙ МЯТЕЖНИК. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
        </div>
    </footer>
);

export default Footer;
