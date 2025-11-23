import React from 'react';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SelectArea = () => {
    const navigate = useNavigate();

    const areas = [
        { name: 'Madhapur', orders: 15 },
        { name: 'Hitech City', orders: 8 },
        { name: 'Gachibowli', orders: 6 },
        { name: 'Kondapur', orders: 12 },
        { name: 'Kukatpally', orders: 4 }
    ];

    const handleAreaClick = (areaName) => {
        navigate(`/area-orders/${areaName}`);
    };

    return (
        <div style={{
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: '#2563eb',
                padding: '2rem 1.5rem',
                color: 'white'
            }}>
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem'
                }}>Select Delivery Area</h1>
                <p style={{
                    fontSize: '0.95rem',
                    opacity: 0.9
                }}>Choose an area to view available orders</p>
            </div>

            {/* Area List */}
            <div style={{
                padding: '1rem',
                flex: 1,
                backgroundColor: '#f9fafb'
            }}>
                {areas.map((area, index) => (
                    <div
                        key={index}
                        onClick={() => handleAreaClick(area.name)}
                        style={{
                            backgroundColor: 'white',
                            padding: '1.25rem',
                            borderRadius: '0.75rem',
                            marginBottom: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            cursor: 'pointer',
                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.2s, box-shadow 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
                        }}
                    >
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: '#dbeafe',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            <MapPin size={24} color="#2563eb" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#111827',
                                marginBottom: '0.25rem'
                            }}>{area.name}</h3>
                            <p style={{
                                fontSize: '0.9rem',
                                color: '#6b7280'
                            }}>Tap to view available orders</p>
                        </div>
                        {area.orders > 0 && (
                            <div style={{
                                backgroundColor: '#2563eb',
                                color: 'white',
                                padding: '0.5rem 0.75rem',
                                borderRadius: '9999px',
                                fontSize: '0.9rem',
                                fontWeight: '600'
                            }}>
                                {area.orders} {area.orders === 1 ? 'order' : 'orders'}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SelectArea;
