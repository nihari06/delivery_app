import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Sidebar from '../components/Sidebar';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';

const PastOrders = () => {
    const navigate = useNavigate();
    const { pickedOrders } = useOrders();
    const { userData } = useUser();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(true);

    const handleToggleOnline = () => {
        if (isOnline) {
            navigate('/offline');
        } else {
            navigate('/face-verification');
        }
    };

    const pastDeliveries = [
        {
            id: 'ORD101',
            customerName: 'Rahul Kumar',
            status: 'Delivered',
            amount: 85,
            mealType: 'Lunch',
            location: 'Phoenix Hostel, Madhapur',
            date: '2025-11-22 12:45 PM'
        },
        {
            id: 'ORD102',
            customerName: 'Priya Sharma',
            status: 'Delivered',
            amount: 95,
            mealType: 'Lunch',
            location: 'Tech Tower, Hitech City',
            date: '2025-11-22 1:15 PM'
        },
        {
            id: 'ORD103',
            customerName: 'Amit Patel',
            status: 'Pending',
            amount: 120,
            mealType: 'Dinner',
            location: 'Green Apartments',
            date: '2025-11-21 8:30 PM'
        },
        {
            id: 'ORD104',
            customerName: 'Sneha Reddy',
            status: 'Issue',
            amount: 90,
            mealType: 'Dinner',
            location: 'Silver Heights',
            date: '2025-11-21 7:00 AM'
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return '#22c55e';
            case 'Pending': return '#f59e0b';
            case 'Issue': return '#ef4444';
            default: return '#6b7280';
        }
    };

    const getMealTypeColor = () => {
        return '#2563eb';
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
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '0.25rem'
                    }}>Past Deliveries</h2>
                    <p style={{
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '1rem'
                    }}>All your delivery history</p>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                    }}>
                        {pastDeliveries.map((delivery) => (
                            <div
                                key={delivery.id}
                                style={{
                                    padding: '1rem',
                                    backgroundColor: '#ffffff',
                                    borderRadius: '0.5rem',
                                    border: '1px solid #e5e7eb'
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    marginBottom: '0.75rem'
                                }}>
                                    <div>
                                        <h3 style={{
                                            fontSize: '0.95rem',
                                            fontWeight: '600',
                                            color: '#111827',
                                            marginBottom: '0.25rem'
                                        }}>{delivery.customerName}</h3>
                                        <p style={{
                                            fontSize: '0.8rem',
                                            color: '#6b7280'
                                        }}>#{delivery.id}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{
                                            fontSize: '1.1rem',
                                            fontWeight: '700',
                                            color: '#111827',
                                            marginBottom: '0.25rem'
                                        }}>₹{delivery.amount}</div>
                                        <span style={{
                                            backgroundColor: getMealTypeColor(),
                                            color: 'white',
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: '0.25rem',
                                            fontSize: '0.75rem',
                                            fontWeight: '600'
                                        }}>
                                            {delivery.mealType}
                                        </span>
                                    </div>
                                </div>

                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: '#6b7280',
                                    fontSize: '0.85rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    <MapPin size={14} />
                                    <span>{delivery.location}</span>
                                </div>

                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: '#6b7280',
                                    fontSize: '0.85rem',
                                    marginBottom: '0.75rem'
                                }}>
                                    <Clock size={14} />
                                    <span>{delivery.date}</span>
                                </div>

                                <div style={{
                                    display: 'inline-block',
                                    backgroundColor: delivery.status === 'Delivered' ? '#dcfce7' : delivery.status === 'Pending' ? '#fef3c7' : '#fee2e2',
                                    color: getStatusColor(delivery.status),
                                    padding: '0.375rem 0.75rem',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.75rem',
                                    fontWeight: '600'
                                }}>
                                    {delivery.status}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <BottomNav badge={pickedOrders.length} />
        </div>
    );
};

export default PastOrders;
