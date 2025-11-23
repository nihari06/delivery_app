import React from 'react';
import { useOrders } from '../context/OrderContext';
import { X, MapPin, Phone, Navigation } from 'lucide-react';

const OrderDetailModal = ({ order, onClose, onMarkDelivered, onNavigate }) => {
    const { markAsDelivered } = useOrders();

    const handleMarkDelivered = () => {
        markAsDelivered(order.id);
        onMarkDelivered(order.id);
    };

    const handleNavigateToCustomer = () => {
        // Open Google Maps with the location
        const address = encodeURIComponent(order.location || 'Phoenix Hostel, Madhapur, Hyderabad');
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${address}`;
        window.open(mapsUrl, '_blank');
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'flex-end'
        }}>
            <div style={{
                backgroundColor: 'white',
                borderTopLeftRadius: '1rem',
                borderTopRightRadius: '1rem',
                width: '100%',
                maxHeight: '80vh',
                overflowY: 'auto',
                padding: '1.5rem'
            }}>
                {/* Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem'
                }}>
                    <h2 style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: '#111827'
                    }}>Order Details</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0.5rem'
                        }}
                    >
                        <X size={24} color="#6b7280" />
                    </button>
                </div>

                {/* Customer Info */}
                <div style={{
                    backgroundColor: '#f9fafb',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    marginBottom: '1rem'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        marginBottom: '0.75rem'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: '#2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.25rem',
                            color: 'white'
                        }}>
                            {order.customerName?.charAt(0) || 'C'}
                        </div>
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
                    </div>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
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
                            <Phone size={16} color="#6b7280" />
                            <span>{order.phone}</span>
                        </div>
                    </div>
                </div>

                {/* Order Details */}
                <div style={{
                    backgroundColor: '#f9fafb',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    marginBottom: '1.5rem'
                }}>
                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '0.75rem'
                    }}>Order Information</h3>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.75rem'
                    }}>
                        <div>
                            <p style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem'
                            }}>Meal Type</p>
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#111827',
                                fontWeight: '500'
                            }}>{order.mealType}</p>
                        </div>
                        <div>
                            <p style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem'
                            }}>Type</p>
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#111827',
                                fontWeight: '500'
                            }}>{order.isVeg ? 'Veg' : 'Non-Veg'}</p>
                        </div>
                        <div>
                            <p style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem'
                            }}>Quantity</p>
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#111827',
                                fontWeight: '500'
                            }}>{order.quantity || 1}</p>
                        </div>
                        <div>
                            <p style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem'
                            }}>Time Slot</p>
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#111827',
                                fontWeight: '500'
                            }}>{order.timeSlot || '12:30 PM'}</p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                }}>
                    <button
                        onClick={handleNavigateToCustomer}
                        style={{
                            width: '100%',
                            backgroundColor: '#2563eb',
                            color: 'white',
                            padding: '0.875rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <Navigation size={18} />
                        Navigate to Customer
                    </button>
                    <button
                        onClick={handleMarkDelivered}
                        style={{
                            width: '100%',
                            backgroundColor: '#22c55e',
                            color: 'white',
                            padding: '0.875rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Mark as Delivered
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailModal;
