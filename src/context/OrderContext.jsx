import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrders must be used within OrderProvider');
    }
    return context;
};

export const OrderProvider = ({ children }) => {
    const [pickedOrders, setPickedOrders] = useState([]);
    const [deliveredOrders, setDeliveredOrders] = useState([]);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [earnings, setEarnings] = useState({
        total: 8450,
        today: 420,
        thisWeek: 3200,
        thisMonth: 8450,
        todayOrders: 12,
        weekOrders: 45,
        monthOrders: 98,
        totalOrders: 98
    });

    const addPickedOrders = (orders) => {
        setPickedOrders(prev => [...prev, ...orders]);
    };

    const markAsDelivered = (orderId) => {
        const order = pickedOrders.find(o => o.id === orderId);
        if (order) {
            setDeliveredOrders(prev => [...prev, order]);
            setPickedOrders(prev => prev.filter(o => o.id !== orderId));

            // Update earnings (₹50 per delivery as example)
            setEarnings(prev => ({
                ...prev,
                total: prev.total + 50,
                today: prev.today + 50,
                thisWeek: prev.thisWeek + 50,
                thisMonth: prev.thisMonth + 50,
                todayOrders: prev.todayOrders + 1,
                weekOrders: prev.weekOrders + 1,
                monthOrders: prev.monthOrders + 1,
                totalOrders: prev.totalOrders + 1
            }));
        }
    };

    const bookSlot = (slot) => {
        setBookedSlots(prev => [...prev, slot]);
    };

    const isSlotBooked = (mealType, date) => {
        return bookedSlots.some(slot =>
            slot.mealType === mealType && slot.date === date
        );
    };

    const value = {
        pickedOrders,
        deliveredOrders,
        earnings,
        bookedSlots,
        addPickedOrders,
        markAsDelivered,
        bookSlot,
        isSlotBooked
    };

    return (
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    );
};
