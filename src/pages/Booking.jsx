import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCustomSlots } from '../utils/tg';

const Booking = () => {
    const [selectedService, setSelectedService] = useState('classic');
    const [selectedDate, setSelectedDate] = useState(12);
    const [selectedTime, setSelectedTime] = useState('');
    const [disabledSlots, setDisabledSlots] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        setDisabledSlots(getCustomSlots());
    }, []);

    const isSlotDisabled = (date, time) => {
        return disabledSlots[date]?.includes(time);
    };

    const allTimes = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];

    const handleConfirm = () => {
        if (!selectedTime) {
            alert("⚠️ Выберите время!");
            return;
        }
        const serviceName = selectedService === 'classic' ? 'Стрижка классическая' : selectedService === 'clipper' ? 'Стрижка машинкой' : 'Борода';
        alert(`✅ ЗАПИСЬ ПОДТВЕРЖДЕНА!\nУслуга: ${serviceName}\nДата: ${selectedDate} октября\nВремя: ${selectedTime}`);
        navigate('/');
    };

    const getPrice = () => {
        if (selectedService === 'classic') return '400₽';
        return '300₽';
    };

    const getDuration = () => {
        if (selectedService === 'classic') return '40 МИНУТ';
        return '20 МИНУТ';
    };

    return (
        <main className="min-h-screen pt-24 pb-32 px-4 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-container/10 -rotate-12 blur-3xl -z-10"></div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative mt-8">
                {/* LEFT SECTION */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="bg-surface-container-low p-1 -rotate-2 relative rounded-lg">
                        <div className="absolute -top-4 -left-4 bg-tertiary text-on-tertiary px-4 py-1 font-black italic -rotate-3 z-10 rounded-lg shadow-md">
                            ШАГ 01
                        </div>
                        <div className="bg-surface p-6 border-l-8 border-primary-container rounded-lg">
                            <h2 className="font-headline font-black text-5xl uppercase tracking-tighter italic mb-8 -rotate-1">ВЫБОР УСЛУГИ</h2>
                            <div className="flex flex-col gap-3">
                                <button 
                                    onClick={() => setSelectedService('classic')}
                                    className={`group flex justify-between items-center p-4 ${selectedService === 'classic' ? 'bg-primary-container text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-bright'} -skew-x-6 hover:translate-x-4 transition-all duration-150 rounded-lg active:scale-95 shiver-effect`}>
                                    <span className="font-bold text-lg font-body uppercase">Стрижка классическая</span>
                                    {selectedService === 'classic' ? <span className="material-symbols-outlined" data-icon="check_circle">check_circle</span> : <span className="text-xs opacity-50 font-mono">400₽</span>}
                                </button>
                                <button 
                                    onClick={() => setSelectedService('clipper')}
                                    className={`group flex justify-between items-center p-4 ${selectedService === 'clipper' ? 'bg-primary-container text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-bright'} -skew-x-6 hover:translate-x-4 transition-all duration-150 rounded-lg active:scale-95 shiver-effect`}>
                                    <span className="font-bold text-lg font-body uppercase">Стрижка машинкой</span>
                                    {selectedService === 'clipper' ? <span className="material-symbols-outlined" data-icon="check_circle">check_circle</span> : <span className="text-xs opacity-50 font-mono">300₽</span>}
                                </button>
                                <button 
                                    onClick={() => setSelectedService('beard')}
                                    className={`group flex justify-between items-center p-4 ${selectedService === 'beard' ? 'bg-primary-container text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-bright'} -skew-x-6 hover:translate-x-4 transition-all duration-150 rounded-lg active:scale-95 shiver-effect`}>
                                    <span className="font-bold text-lg font-body uppercase">Борода</span>
                                    {selectedService === 'beard' ? <span className="material-symbols-outlined" data-icon="check_circle">check_circle</span> : <span className="text-xs opacity-50 font-mono">300₽</span>}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* MIDDLE SECTION */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-surface-container-high p-8 clip-jagged relative border-b-4 border-tertiary rounded-lg">
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="font-headline font-black text-6xl italic uppercase text-primary -rotate-2">ДАТА</h3>
                                <div className="text-right">
                                    <div className="text-6xl font-p5 font-black italic tracking-tighter text-on-background">{selectedDate}</div>
                                    <div className="text-xl font-bold uppercase text-tertiary font-body">ОКТЯБРЯ</div>
                                </div>
                            </div>
                            <div className="grid grid-cols-7 gap-2">
                                {[12, 13, 14, 15, 16, 17, 18].map(day => (
                                    <div 
                                        key={day}
                                        onClick={() => setSelectedDate(day)}
                                        className={`h-10 flex items-center justify-center cursor-pointer font-bold rounded-lg transition-all duration-200 active:scale-95 shiver-effect ${selectedDate === day ? 'bg-primary-container text-white font-p5 font-black text-lg rotate-6 scale-110 shadow-lg relative' : 'bg-surface-container-highest text-on-surface hover:bg-surface-bright font-body'}`}>
                                        {day}
                                        {selectedDate === day && <div className="absolute -top-1 -right-1 w-2 h-2 bg-tertiary rounded-full"></div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-surface-container-low p-8 rotate-1 relative overflow-hidden rounded-lg">
                            <h3 className="font-headline font-black text-6xl italic uppercase text-white mb-6 -rotate-3 text-right">ВРЕМЯ</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {allTimes.map(time => {
                                    const disabled = isSlotDisabled(selectedDate, time);
                                    return (
                                        <button 
                                            key={time}
                                            disabled={disabled}
                                            onClick={() => setSelectedTime(time)}
                                            className={`py-3 px-4 transition-all duration-200 font-body font-black text-xl italic rounded-lg active:scale-95 shiver-effect ${disabled ? 'opacity-20 cursor-not-allowed grayscale' : selectedTime === time ? 'bg-primary text-on-primary font-p5 -skew-x-12 scale-105 shadow-xl' : 'bg-surface-container-highest hover:bg-surface-bright'}`}>
                                            {time}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="bg-surface-container p-12 relative overflow-hidden rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="relative">
                                <input className="peer w-full bg-transparent border-none border-b-2 border-primary py-4 text-2xl font-black uppercase focus:ring-0 placeholder-transparent font-body focus:outline-none" id="name" placeholder=" " type="text" />
                                <label className="absolute left-0 top-0 text-primary-fixed-dim uppercase font-black italic text-sm tracking-widest transition-all peer-placeholder-shown:text-2xl peer-placeholder-shown:top-4 peer-focus:top-0 peer-focus:text-sm peer-focus:-rotate-3 font-headline cursor-text" htmlFor="name">ВАШЕ ИМЯ</label>
                            </div>
                            <div className="relative">
                                <input className="peer w-full bg-transparent border-none border-b-2 border-primary py-4 text-2xl font-black uppercase focus:ring-0 placeholder-transparent font-body focus:outline-none" id="phone" placeholder=" " type="tel"/>
                                <label className="absolute left-0 top-0 text-primary-fixed-dim uppercase font-black italic text-sm tracking-widest transition-all peer-placeholder-shown:text-2xl peer-placeholder-shown:top-4 peer-focus:top-0 peer-focus:text-sm peer-focus:-rotate-3 font-headline cursor-text" htmlFor="phone">ТЕЛЕФОН</label>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-end items-center gap-8 pt-12">
                        <div className="text-right">
                            <div className="font-headline font-black text-tertiary italic text-4xl">ИТОГО: {getPrice()}</div>
                            <div className="font-body font-bold text-[10px] opacity-70 uppercase tracking-widest">ДЛИТЕЛЬНОСТЬ: {getDuration()}</div>
                        </div>
                        <button 
                            onClick={handleConfirm}
                            className="group relative overflow-visible transform hover:scale-105 active:scale-95 shiver-effect transition-all duration-200">
                            <div className="relative bg-primary-container px-16 py-8 clip-shatter overflow-hidden shadow-[10px_10px_0px_#fdd400] rounded-lg">
                                <div className="relative flex flex-col items-center">
                                    <span className="text-white font-headline font-black text-6xl italic leading-none tracking-tighter -rotate-1 group-hover:text-tertiary transition-colors">ПОДТВЕРДИТЬ</span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Booking;
