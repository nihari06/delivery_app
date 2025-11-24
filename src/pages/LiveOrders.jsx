import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Sidebar from '../components/Sidebar';
import OrderDetailModal from '../components/OrderDetailModal';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';

const LiveOrders = () => {
    const navigate = useNavigate();
    const { pickedOrders, markAsDelivered } = useOrders();
    const { userData } = useUser();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(true);

    const handleToggleOnline = () => {
        if (isOnline) {
            navigate('/offline');
        } else {
            navigate('/face-verification');
        }
    };

    const handleViewDetails = (order) => {
        setSelectedOrder(order);
    };

    const handleMarkDelivered = (orderId) => {
        markAsDelivered(orderId);
        setSelectedOrder(null);
    };

    const handleNavigate = () => {
        alert('Opening navigation to customer location...');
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
                {pickedOrders.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '3rem 1rem',
                        color: '#6b7280'
                    }}>
                        <p style={{ fontSize: '1.1rem' }}>No active orders</p>
                        <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            Pick orders from restaurant to see them here
                        </p>
                    </div>
                ) : (
                    pickedOrders.map((order) => (
                        <div
                            key={order.id}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '0.75rem',
                                padding: '1.25rem',
                                marginBottom: '1rem',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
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
                                        fontSize: '1.1rem',
                                        fontWeight: '600',
                                        color: '#111827',
                                        marginBottom: '0.25rem'
                                    }}>{order.customerName}</h3>
                                    <p style={{
                                        fontSize: '0.9rem',
                                        color: '#6b7280'
                                    }}>{order.orderId || `#ORD${order.id}`}</p>
                                </div>
                                <span style={{
                                    backgroundColor: order.customerType === 'Hosteler' ? '#f3e8ff' : '#dbeafe',
                                    color: order.customerType === 'Hosteler' ? '#7c3aed' : '#2563eb',
                                    padding: '0.375rem 0.75rem',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.8rem',
                                    fontWeight: '600'
                                }}>
                                    {order.customerType}
                                </span>
                            </div>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.5rem',
                                marginBottom: '1rem'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: '#374151',
                                    fontSize: '0.9rem'
                                }}>
                                    <MapPin size={16} color="#6b7280" />
                                    <span>{order.location}</span>
                                </div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: '#374151',
                                    fontSize: '0.9rem'
                                }}>
                                    <Clock size={16} color="#6b7280" />
                                    <span>
                                        {order.customerType === 'Hosteler' && order.mealType === 'Lunch'
                                            ? '7:30 AM - 8:00 AM'
                                            : (order.timeSlot || '12:30 PM - 1:00 PM')}
                                    </span>
                                </div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: '#374151',
                                    fontSize: '0.9rem'
                                }}>
                                    <Phone size={16} color="#6b7280" />
                                    <span>{order.phone}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => handleViewDetails(order)}
                                style={{
                                    width: '100%',
                                    backgroundColor: '#2563eb',
                                    color: 'white',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                View Details
                            </button>
                        </div>
                    ))
                )}
            </div>

            <BottomNav badge={pickedOrders.length} />

            {selectedOrder && (
                <OrderDetailModal
                    order={selectedOrder}
                    onClose={() => setSelectedOrder(null)}
                    onMarkDelivered={handleMarkDelivered}
                    onNavigate={handleNavigate}
                />
            )}
        </div>
    );
};

export default LiveOrders;
