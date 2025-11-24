import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Sidebar from '../components/Sidebar';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';

const Slots = () => {
    const navigate = useNavigate();
    const { pickedOrders, bookSlot, isSlotBooked } = useOrders();
    const { userData } = useUser();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(true);

    const handleToggleOnline = () => {
        if (isOnline) {
            navigate('/offline');
        } else {
            navigate('/face-verification');
        }
    };

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const getWeekDates = () => {
        const dates = [];
        const today = new Date(selectedDate);
        const dayOfWeek = today.getDay();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - dayOfWeek);

        for (let i = 0; i < 7; i++) {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i);
            dates.push(date);
        }
        return dates;
    };

    const weekDates = getWeekDates();

    const slots = [
        { mealType: 'Tiffin', color: '#fce7f3' },
        { mealType: 'Lunch', color: '#dbeafe' },
        { mealType: 'Dinner', color: '#fef3c7' },
        { mealType: 'Snacks', color: '#dcfce7' }
    ];

    const handleBookSlot = (mealType) => {
        const dateStr = selectedDate.toDateString();
        if (!isSlotBooked(mealType, dateStr)) {
            bookSlot({ mealType, date: dateStr });
            alert(`You have booked the slot for this ${mealType}`);
        }
    };

    const formatDate = (date) => {
        return `${weekDays[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            paddingBottom: '5rem'
        }}>
            <Header
                userName={userData.name || 'Guest User'}
                phone={userData.phone || '0000000000'}
                isOnline={isOnline}
                onToggleOnline={handleToggleOnline}
                onMenuClick={() => setSidebarOpen(true)}
            />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div style={{ padding: '1rem' }}>
                {/* Title */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h1 style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '0.5rem'
                    }}>Select Delivery Slots</h1>
                    <p style={{
                        fontSize: '0.9rem',
                        color: '#6b7280'
                    }}>Choose a date and book available slots</p>
                </div>

                {/* Date Picker */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1rem'
                    }}>
                        <button
                            onClick={() => {
                                const newDate = new Date(selectedDate);
                                newDate.setDate(newDate.getDate() - 7);
                                setSelectedDate(newDate);
                            }}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '0.5rem'
                            }}
                        >
                            <ChevronLeft size={20} color="#6b7280" />
                        </button>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#111827'
                            }}>{formatDate(selectedDate)}</div>
                            <div style={{
                                fontSize: '0.85rem',
                                color: '#6b7280'
                            }}>{selectedDate.getFullYear()}</div>
                        </div>
                        <button
                            onClick={() => {
                                const newDate = new Date(selectedDate);
                                newDate.setDate(newDate.getDate() + 7);
                                setSelectedDate(newDate);
                            }}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '0.5rem'
                            }}
                        >
                            <ChevronRight size={20} color="#6b7280" />
                        </button>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(7, 1fr)',
                        gap: '0.5rem'
                    }}>
                        {weekDates.map((date, index) => {
                            const isSelected = date.toDateString() === selectedDate.toDateString();
                            const isToday = date.toDateString() === new Date().toDateString();

                            return (
                                <button
                                    key={index}
                                    onClick={() => setSelectedDate(date)}
                                    style={{
                                        backgroundColor: isSelected ? '#2563eb' : isToday ? '#dbeafe' : '#f3f4f6',
                                        color: isSelected ? 'white' : '#374151',
                                        border: 'none',
                                        borderRadius: '0.5rem',
                                        padding: '0.75rem 0.5rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.85rem',
                                        fontWeight: isSelected ? '600' : '500'
                                    }}
                                >
                                    <div>{weekDays[date.getDay()]}</div>
                                    <div style={{ fontSize: '1rem', fontWeight: '600' }}>{date.getDate()}</div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Slots */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Slots for {formatDate(selectedDate)}</h2>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                    }}>
                        {slots.map((slot) => {
                            const dateStr = selectedDate.toDateString();
                            const booked = isSlotBooked(slot.mealType, dateStr);

                            return (
                                <div
                                    key={slot.mealType}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '1rem',
                                        backgroundColor: slot.color,
                                        borderRadius: '0.5rem'
                                    }}
                                >
                                    <div>
                                        <h3 style={{
                                            fontSize: '1.05rem',
                                            fontWeight: '600',
                                            color: '#111827',
                                            marginBottom: '0.25rem'
                                        }}>{slot.mealType}</h3>
                                    </div>
                                    <button
                                        onClick={() => handleBookSlot(slot.mealType)}
                                        disabled={booked}
                                        style={{
                                            backgroundColor: booked ? '#9ca3af' : 'white',
                                            color: booked ? 'white' : '#111827',
                                            border: booked ? 'none' : '1px solid #d1d5db',
                                            padding: '0.5rem 1.25rem',
                                            borderRadius: '0.375rem',
                                            fontSize: '0.9rem',
                                            fontWeight: '600',
                                            cursor: booked ? 'not-allowed' : 'pointer'
                                        }}
                                    >
                                        {booked ? 'Booked' : 'Book Now'}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <BottomNav badge={pickedOrders.length} />
        </div>
    );
};

export default Slots;
