import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../utils/tg';

const Lookbook = () => {
    const navigate = useNavigate();
    const user = getUser();
    
    const looks = [
        { id: 1, name: "URBAN_FADE", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfAjLvEhm-K9zPJ3G-Zg2mykLeTimE-jVD6Z4Ibqj05youIIeYpu22qKnVI86Ad4cwtiQdwL45UJXUK1Z4qJ230zF9Bmg7zZlxciY7OAl-9BBWrBHuQeaXSMlMHRrygwujhqzci2d-Cr716YnPgxFAaprUIpuT0Nmozj60TrgdRvMUJGIO-bbqdde-LeS-6UHR7FXANMBsB7UhjT1fF1HzeoLZmRSE0Hu5APQ_jIJqMWeuwg1PfcoRmMiYL-Lfrb8ZJ7J8zbketoqT", rotation: "rotate-2" },
        { id: 2, name: "TEXTURED_CROP", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt7j0FXXvKW_eBkwz6IdyQDWngxXgyYvUPeJ3cOc93r_u3R6P5joQZZElwZSUATqG0gPoOHP3UEFr1oOxeci5tHrVzwQ5qsUpzoauCWGV3A1hldqNfWU1uWBQZ-F1ioXIkOebAk1k7YIWhONBW4Yz0iCnQeMC5YESxnUe-BvbLd_cV0-LOh-4g81vS7BAesD2g62F4ViowbHmwcRdyhBQ-sZXy1IO_FT2ozNE__BJBWrU7In9iSi658b_ZjcNVLOPZyVXxTD3yxwU_", rotation: "-rotate-3", offset: "md:mt-24" }
    ];

    const userHistory = [
        { date: "12.02.2024", type: "Стрижка классическая", img: "https://images.unsplash.com/photo-1517832606299-7ae9b620a186?q=80&w=400" },
        { date: "15.01.2024", type: "Борода", img: "https://images.unsplash.com/photo-1593726852932-5259ba8b8496?q=80&w=400" }
    ];

    return (
        <main className="min-h-screen pt-32 pb-32 px-4 md:px-12 max-w-7xl mx-auto">
            <section className="relative mb-24">
                <div className="relative z-10">
                    <h2 className="font-headline text-7xl md:text-[8rem] font-black italic uppercase -rotate-2 text-primary tracking-tighter inline-block bg-background px-6 py-2 shadow-[20px_20px_0_0_#fdd400] rounded-lg">
                        LOOKBOOK
                    </h2>
                </div>
            </section>

            {user && (
                <section className="mb-24 relative">
                    <h3 className="font-headline text-5xl text-white mb-8 italic uppercase border-l-8 border-tertiary pl-6">МОИ СТРИЖКИ</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {userHistory.map((item, i) => (
                            <div key={i} className="bg-surface-container-high p-4 flex gap-6 items-center border-b-4 border-tertiary -skew-x-3 rounded-lg">
                                <div className="w-24 h-24 bg-surface-container-highest overflow-hidden rounded-lg shrink-0">
                                    <img src={item.img} className="w-full h-full object-cover grayscale" />
                                </div>
                                <div>
                                    <div className="font-body font-black text-xl text-tertiary italic">{item.date}</div>
                                    <div className="font-headline text-2xl text-white uppercase">{item.type}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <h3 className="font-headline text-5xl text-white mb-12 italic uppercase border-l-8 border-primary pl-6">ГАЛЕРЕЯ РАБОТ</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-x-20 md:gap-y-32 relative">
                {looks.map((look) => (
                    <div 
                        key={look.id} 
                        onClick={() => navigate('/booking')}
                        className={`relative group cursor-pointer active:scale-95 shiver-effect ${look.offset || ''}`}>
                        <div className={`bg-white p-5 pb-16 ${look.rotation} group-hover:rotate-0 transition-transform duration-500 shadow-2xl relative z-10 rounded-lg`}>
                            <div className="aspect-square bg-surface-container-highest overflow-hidden rounded-lg">
                                <img alt={look.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" src={look.img}/>
                            </div>
                            <h3 className="mt-6 font-headline text-3xl text-black font-black uppercase italic tracking-tight">{look.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Lookbook;
