import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    return (
        <main className="relative pt-24 min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-[795px] flex flex-col justify-center items-start px-6 md:px-24 overflow-hidden">
                <div className="absolute right-0 top-0 w-2/3 h-full -z-10 opacity-40 mix-blend-screen skew-x-[-6deg] translate-x-20">
                    <img className="w-full h-full object-cover grayscale contrast-125" alt="portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoCckJzclsxZ_1q40gOcBvvJnqOZlfhOAlE7LmgU6FUJSEmVGqwEjWn2T8QyyvOwVxIWzVa2zGtMVUawy44s5I2h_AieVgjAZoaUe7hpdO2AZAs5QDpoQH9GQLQDHZXB46c64mCoLvbvZ9C73d221uo9vIIf4QIIcjGFzWiVjuYDLyNCZJbA7Bw8WJpuApQYguq93IRcApvimAv6yeCP2fpONV-NsxaheNnED5TSwSD6j3O5Z5IIOsgCtT2RpQgMPXdw492dsujD99"/>
                </div>
                <div className="relative z-10 max-w-4xl">
                    <div className="inline-block bg-primary-container text-on-primary-container px-4 py-1 font-headline italic -rotate-3 mb-6 tracking-widest text-2xl">
                        EST. 2024
                    </div>
                    <h1 className="text-8xl md:text-[12rem] font-black italic uppercase leading-[0.85] font-headline tracking-tighter -rotate-3 mb-8">
                        <span className="block text-on-background">BRBR_</span>
                        <span className="block text-primary-container drop-shadow-[10px_10px_0px_#1c1b1b]">SHOP</span>
                    </h1>
                    <p className="font-body text-xl md:text-2xl font-normal max-w-xl mb-12 border-l-4 border-primary pl-6 py-2 bg-surface-container-low/50 backdrop-blur-sm leading-relaxed">
                        ТЕРРИТОРИЯ СУВЕРЕННОГО МЯТЕЖА. МЫ НЕ ПРОСТО СТРИЖЕМ. МЫ СОЗДАЕМ ТВОЙ ХАРАКТЕР.
                    </p>
                    <button onClick={() => navigate('/booking')} className="group relative px-12 py-6 bg-primary-container text-on-primary font-headline font-black text-4xl uppercase tracking-tighter transition-all hover:skew-x-[-12deg] active:scale-95 shiver-effect hover:shadow-[10px_10px_0px_#e9c400] rounded-lg">
                        ЗАПИСАТЬСЯ
                        <span className="absolute -right-4 -top-4 material-symbols-outlined text-tertiary text-5xl" data-icon="bolt">bolt</span>
                    </button>
                </div>
                <div className="absolute bottom-10 left-0 w-full flex gap-4 overflow-hidden whitespace-nowrap opacity-20 pointer-events-none select-none">
                    <span className="text-9xl font-black italic font-headline uppercase text-outline-variant opacity-30 tracking-tight">FREEDOM REBEL STYLE CUT BEARD DARK METAPHOR SOVEREIGN</span>
                </div>
            </section>

            {/* Services Section */}
            <section className="relative px-6 py-24 bg-surface-container-low overflow-hidden" id="services">
                <div className="absolute top-0 left-0 w-full h-12 bg-background transform -skew-y-2 origin-left"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                        <h2 className="text-6xl md:text-8xl font-black italic uppercase font-headline -rotate-2 bg-background text-on-background px-6 py-4 inline-block shadow-[8px_8px_0px_#d32f2f] tracking-tighter rounded-lg">
                            МЕНЮ УСЛУГ
                        </h2>
                        <p className="font-headline text-3xl text-primary uppercase tracking-[0.2em] mb-4 italic">THE CUTTING EDGE</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div onClick={() => navigate('/booking')} className="group relative bg-surface-container p-8 transition-all hover:bg-surface-bright border-b-8 border-primary-container rounded-lg cursor-pointer active:scale-95 shiver-effect">
                            <div className="absolute top-4 right-4 text-primary opacity-20 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-6xl" data-icon="content_cut">content_cut</span>
                            </div>
                            <h3 className="text-4xl font-headline italic mb-4 group-hover:text-primary-container transition-colors uppercase tracking-tight">Стрижка классическая</h3>
                            <p className="text-on-secondary-container mb-8 font-normal leading-relaxed">Бессмертный стиль для настоящего мятежника. Мы подчеркнем твой характер.</p>
                            <div className="flex justify-between items-end">
                                <span className="text-5xl font-headline italic text-tertiary">400₽</span>
                                <span className="text-sm font-headline uppercase tracking-widest opacity-50">40 МИНУТ</span>
                            </div>
                        </div>
                        <div onClick={() => navigate('/booking')} className="group relative bg-surface-container p-8 transition-all hover:bg-surface-bright border-b-8 border-tertiary rounded-lg cursor-pointer active:scale-95 shiver-effect">
                            <div className="absolute top-4 right-4 text-tertiary opacity-20 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-6xl" data-icon="face">face</span>
                            </div>
                            <h3 className="text-4xl font-headline italic mb-4 group-hover:text-tertiary transition-colors uppercase tracking-tight">Уход за бородой</h3>
                            <p className="text-on-secondary-container mb-8 font-normal leading-relaxed">Коррекция формы и опасное бритье. Королевский ритуал.</p>
                            <div className="flex justify-between items-end">
                                <span className="text-5xl font-headline italic text-tertiary">300₽</span>
                                <span className="text-sm font-headline uppercase tracking-widest opacity-50">20 МИНУТ</span>
                            </div>
                        </div>
                        <div onClick={() => navigate('/booking')} className="group relative bg-primary-container text-on-primary-container p-8 transition-all -rotate-1 shadow-[15px_15px_0px_#131313] rounded-lg cursor-pointer hover:rotate-0 active:scale-95 shiver-effect">
                            <div className="absolute top-4 right-4 text-on-primary opacity-30">
                                <span className="material-symbols-outlined text-6xl" data-icon="star">star</span>
                            </div>
                            <h3 className="text-4xl font-headline italic mb-4 uppercase tracking-tight">Стрижка машинкой</h3>
                            <p className="mb-8 font-normal leading-relaxed">Ультракоротко и дерзко. Ничего лишнего, только сталь и стиль.</p>
                            <div className="flex justify-between items-end">
                                <span className="text-5xl font-headline italic text-on-primary">300₽</span>
                                <span className="text-sm font-headline uppercase tracking-widest opacity-70">20 МИНУТ</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
