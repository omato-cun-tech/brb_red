import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_ID, getCustomSlots, getUser, saveCustomSlots } from '../utils/tg';

const Admin = () => {
    const [selectedDate, setSelectedDate] = useState(12);
    const [customSlots, setCustomSlots] = useState({});
    const navigate = useNavigate();
    const user = getUser();

    useEffect(() => {
        setCustomSlots(getCustomSlots());
        // Simple security check
        if (user?.id !== ADMIN_ID) {
            navigate('/');
        }
    }, [user, navigate]);

    const allTimes = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];

    const toggleSlot = (time) => {
        const currentSlots = { ...customSlots };
        if (!currentSlots[selectedDate]) currentSlots[selectedDate] = [];
        
        if (currentSlots[selectedDate].includes(time)) {
            currentSlots[selectedDate] = currentSlots[selectedDate].filter(t => t !== time);
        } else {
            currentSlots[selectedDate].push(time);
        }
        
        setCustomSlots(currentSlots);
        saveCustomSlots(currentSlots);
    };

    return (
        <main className="min-h-screen pt-32 pb-32 px-4 max-w-4xl mx-auto">
            <h2 className="font-headline text-6xl text-primary uppercase italic mb-12 -rotate-2">Админка: Слоты</h2>
            
            <div className="bg-surface-container p-8 rounded-lg mb-8">
                <h3 className="font-headline text-3xl mb-6">1. Выберите дату</h3>
                <div className="flex gap-2 overflow-x-auto pb-4">
                    {[12, 13, 14, 15, 16, 17, 18].map(day => (
                        <button key={day} onClick={() => setSelectedDate(day)} className={`px-6 py-2 rounded-lg font-black ${selectedDate === day ? 'bg-primary text-white' : 'bg-surface-container-high'}`}>{day}</button>
                    ))}
                </div>
            </div>

            <div className="bg-surface-container p-8 rounded-lg">
                <h3 className="font-headline text-3xl mb-6">2. Отключить время (Красный = Занято)</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {allTimes.map(time => {
                        const isDisabled = customSlots[selectedDate]?.includes(time);
                        return (
                            <button 
                                key={time} 
                                onClick={() => toggleSlot(time)}
                                className={`py-4 rounded-lg font-black text-2xl italic transition-all ${isDisabled ? 'bg-primary text-white scale-95 shadow-inner' : 'bg-surface-container-highest opacity-50'}`}>
                                {time}
                            </button>
                        );
                    })}
                </div>
            </div>
            
            <button onClick={() => navigate('/')} className="mt-12 bg-white text-black px-8 py-4 font-headline text-2xl italic -rotate-1 hover:rotate-0 transition-all rounded-lg">ВЫЙТИ ИЗ АДМИНКИ</button>
        </main>
    );
};

export default Admin;
