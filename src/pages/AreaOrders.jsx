import React, { useState } from 'react';
import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const AreaOrders = () => {
    const navigate = useNavigate();
    const { areaName } = useParams();
    const [selectedOrders, setSelectedOrders] = useState([]);

    // Mock data - replace with actual data from API
    // All orders with their respective areas
    const allOrders = [
        // Madhapur - 15 orders
        {
            id: 1,
            customerName: 'Sneha Reddy',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 501, Tech Towers, Madhapur',
            phone: '9876543211',
            mealType: 'Tiffin',
            timeSlot: '7:30 AM - 8:00 AM',
            isVeg: true,
            quantity: 2
        },
        {
            id: 2,
            customerName: 'Karthik Rao',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 301, Phoenix Hostel, Madhapur',
            phone: '9876543214',
            mealType: 'Tiffin',
            timeSlot: '7:45 AM - 8:15 AM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 3,
            customerName: 'Divya Nair',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 203, Tech Towers, Madhapur',
            phone: '9876543215',
            mealType: 'Tiffin',
            timeSlot: '8:00 AM - 8:30 AM',
            isVeg: false,
            quantity: 1
        },
        {
            id: 4,
            customerName: 'Rahul Kumar',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 204, Phoenix Hostel, Madhapur',
            phone: '9876543210',
            mealType: 'Lunch',
            timeSlot: '12:30 PM - 1:00 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 5,
            customerName: 'Ananya Singh',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 402, Tech Towers, Madhapur',
            phone: '9876543216',
            mealType: 'Lunch',
            timeSlot: '12:45 PM - 1:15 PM',
            isVeg: true,
            quantity: 2
        },
        {
            id: 6,
            customerName: 'Vikram Mehta',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 108, Phoenix Hostel, Madhapur',
            phone: '9876543217',
            mealType: 'Lunch',
            timeSlot: '1:00 PM - 1:30 PM',
            isVeg: false,
            quantity: 1
        },
        {
            id: 7,
            customerName: 'Pooja Desai',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 601, Tech Towers, Madhapur',
            phone: '9876543218',
            mealType: 'Lunch',
            timeSlot: '1:15 PM - 1:45 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 8,
            customerName: 'Priya Sharma',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 302, Tech Towers, Madhapur',
            phone: '9876543213',
            mealType: 'Snacks',
            timeSlot: '4:30 PM - 5:00 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 9,
            customerName: 'Rohan Gupta',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 405, Phoenix Hostel, Madhapur',
            phone: '9876543219',
            mealType: 'Snacks',
            timeSlot: '4:45 PM - 5:15 PM',
            isVeg: false,
            quantity: 2
        },
        {
            id: 10,
            customerName: 'Neha Kapoor',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 701, Tech Towers, Madhapur',
            phone: '9876543220',
            mealType: 'Snacks',
            timeSlot: '5:00 PM - 5:30 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 11,
            customerName: 'Amit Patel',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 105, Phoenix Hostel, Madhapur',
            phone: '9876543212',
            mealType: 'Dinner',
            timeSlot: '7:30 PM - 8:00 PM',
            isVeg: false,
            quantity: 1
        },
        {
            id: 12,
            customerName: 'Sanjay Kumar',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 801, Tech Towers, Madhapur',
            phone: '9876543221',
            mealType: 'Dinner',
            timeSlot: '7:45 PM - 8:15 PM',
            isVeg: true,
            quantity: 2
        },
        {
            id: 13,
            customerName: 'Meera Iyer',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 502, Phoenix Hostel, Madhapur',
            phone: '9876543222',
            mealType: 'Dinner',
            timeSlot: '8:00 PM - 8:30 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 14,
            customerName: 'Arjun Reddy',
            customerType: 'Employee',
            area: 'Madhapur',
            location: 'Tech Towers, Madhapur',
            address: 'Flat 102, Tech Towers, Madhapur',
            phone: '9876543223',
            mealType: 'Dinner',
            timeSlot: '8:15 PM - 8:45 PM',
            isVeg: false,
            quantity: 1
        },
        {
            id: 15,
            customerName: 'Kavya Menon',
            customerType: 'Hosteler',
            area: 'Madhapur',
            location: 'Phoenix Hostel, Madhapur',
            address: 'Room 603, Phoenix Hostel, Madhapur',
            phone: '9876543224',
            mealType: 'Dinner',
            timeSlot: '8:30 PM - 9:00 PM',
            isVeg: true,
            quantity: 1
        },
        // Hitech City - 8 orders
        {
            id: 16,
            customerName: 'Rajesh Verma',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Cyber Towers, Hitech City',
            address: 'Office 301, Cyber Towers',
            phone: '9876543225',
            mealType: 'Tiffin',
            timeSlot: '7:30 AM - 8:00 AM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 17,
            customerName: 'Lakshmi Nair',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Mindspace, Hitech City',
            address: 'Floor 5, Mindspace',
            phone: '9876543226',
            mealType: 'Lunch',
            timeSlot: '12:30 PM - 1:00 PM',
            isVeg: true,
            quantity: 2
        },
        {
            id: 18,
            customerName: 'Suresh Babu',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Cyber Towers, Hitech City',
            address: 'Office 502, Cyber Towers',
            phone: '9876543227',
            mealType: 'Lunch',
            timeSlot: '1:00 PM - 1:30 PM',
            isVeg: false,
            quantity: 1
        },
        {
            id: 19,
            customerName: 'Deepa Rao',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Mindspace, Hitech City',
            address: 'Floor 3, Mindspace',
            phone: '9876543228',
            mealType: 'Snacks',
            timeSlot: '4:30 PM - 5:00 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 20,
            customerName: 'Anil Kumar',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Cyber Towers, Hitech City',
            address: 'Office 201, Cyber Towers',
            phone: '9876543229',
            mealType: 'Dinner',
            timeSlot: '7:30 PM - 8:00 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 21,
            customerName: 'Swathi Reddy',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Mindspace, Hitech City',
            address: 'Floor 7, Mindspace',
            phone: '9876543230',
            mealType: 'Dinner',
            timeSlot: '8:00 PM - 8:30 PM',
            isVeg: false,
            quantity: 2
        },
        {
            id: 22,
            customerName: 'Harish Chandra',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Cyber Towers, Hitech City',
            address: 'Office 401, Cyber Towers',
            phone: '9876543231',
            mealType: 'Dinner',
            timeSlot: '8:15 PM - 8:45 PM',
            isVeg: true,
            quantity: 1
        },
        {
            id: 23,
            customerName: 'Nandini Sharma',
            customerType: 'Employee',
            area: 'Hitech City',
            location: 'Mindspace, Hitech City',
            address: 'Floor 2, Mindspace',
            phone: '9876543232',
            mealType: 'Lunch',
            timeSlot: '12:45 PM - 1:15 PM',
            isVeg: true,
            quantity: 1
        }
    ];

    // Filter orders based on selected area
    const orders = allOrders.filter(order => order.area === areaName);

    const toggleOrderSelection = (orderId) => {
        setSelectedOrders(prev =>
            prev.includes(orderId)
                ? prev.filter(id => id !== orderId)
                : [...prev, orderId]
        );
    };

    const handleContinue = () => {
        if (selectedOrders.length > 0) {
            const selectedOrderObjects = orders.filter(order => selectedOrders.includes(order.id));
            navigate('/restaurant-pickup', { state: { selectedOrders: selectedOrderObjects } });
        }
    };

    const getMealTypeColor = (mealType) => {
        const colors = {
            'Lunch': '#2563eb',
            'Tiffin': '#2563eb',
            'Dinner': '#2563eb',
            'Snacks': '#2563eb'
        };
        return colors[mealType] || '#2563eb';
    };

    return (
        <div style={{
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#f9fafb'
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: 'none',
                        padding: 0,
                        marginBottom: '1rem',
                        color: '#374151',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: '#111827'
                }}>{areaName}</h1>
                <p style={{
                    color: '#6b7280',
                    fontSize: '0.95rem',
                    marginTop: '0.25rem'
                }}>{orders.length} orders available</p>
            </div>

            {/* Orders List */}
            <div style={{
                padding: '1rem',
                flex: 1,
                paddingBottom: '5rem'
            }}>
                {orders.map((order) => (
                    <div
                        key={order.id}
                        onClick={() => toggleOrderSelection(order.id)}
                        style={{
                            backgroundColor: 'white',
                            padding: '1.25rem',
                            borderRadius: '0.75rem',
                            marginBottom: '0.75rem',
                            border: selectedOrders.includes(order.id) ? '2px solid #2563eb' : '1px solid #e5e7eb',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {/* Checkbox */}
                            <div style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '0.25rem',
                                border: selectedOrders.includes(order.id) ? '2px solid #2563eb' : '2px solid #d1d5db',
                                backgroundColor: selectedOrders.includes(order.id) ? '#2563eb' : 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                marginTop: '0.25rem'
                            }}>
                                {selectedOrders.includes(order.id) && (
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                )}
                            </div>

                            {/* Order Details */}
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <h3 style={{
                                        fontSize: '1.1rem',
                                        fontWeight: '600',
                                        color: '#111827'
                                    }}>{order.customerName}</h3>
                                    <span style={{
                                        backgroundColor: order.customerType === 'Hosteler' ? '#f3e8ff' : '#dbeafe',
                                        color: order.customerType === 'Hosteler' ? '#7c3aed' : '#2563eb',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '600'
                                    }}>
                                        {order.customerType}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                    <MapPin size={16} color="#6b7280" style={{ marginTop: '2px', flexShrink: 0 }} />
                                    <div>
                                        <p style={{ fontSize: '0.9rem', color: '#374151', fontWeight: '500' }}>
                                            {order.location}
                                        </p>
                                        <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                                            {order.address}
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <Phone size={16} color="#6b7280" />
                                    <p style={{ fontSize: '0.9rem', color: '#374151' }}>{order.phone}</p>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' }}>
                                    {/* Show Tiffin badge first for hostel members with Lunch */}
                                    {order.customerType === 'Hosteler' && order.mealType === 'Lunch' && (
                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                            <span style={{
                                                backgroundColor: getMealTypeColor('Tiffin'),
                                                color: 'white',
                                                padding: '0.375rem 0.75rem',
                                                borderRadius: '0.375rem',
                                                fontSize: '0.85rem',
                                                fontWeight: '600'
                                            }}>
                                                Tiffin
                                            </span>
                                            <span style={{
                                                backgroundColor: order.isVeg ? '#dcfce7' : '#fee2e2',
                                                color: order.isVeg ? '#16a34a' : '#dc2626',
                                                padding: '0.375rem 0.75rem',
                                                borderRadius: '0.375rem',
                                                fontSize: '0.85rem',
                                                fontWeight: '600'
                                            }}>
                                                {order.isVeg ? 'Veg' : 'Non-Veg'}
                                            </span>
                                        </div>
                                    )}
                                    {/* Show main meal type badge */}
                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <span style={{
                                            backgroundColor: getMealTypeColor(order.mealType),
                                            color: 'white',
                                            padding: '0.375rem 0.75rem',
                                            borderRadius: '0.375rem',
                                            fontSize: '0.85rem',
                                            fontWeight: '600'
                                        }}>
                                            {order.mealType}
                                        </span>
                                        <span style={{
                                            backgroundColor: order.isVeg ? '#dcfce7' : '#fee2e2',
                                            color: order.isVeg ? '#16a34a' : '#dc2626',
                                            padding: '0.375rem 0.75rem',
                                            borderRadius: '0.375rem',
                                            fontSize: '0.85rem',
                                            fontWeight: '600'
                                        }}>
                                            {order.isVeg ? 'Veg' : 'Non-Veg'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Continue Button */}
            {selectedOrders.length > 0 && (
                <div style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '1rem',
                    backgroundColor: 'white',
                    boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                    <button
                        onClick={handleContinue}
                        style={{
                            width: '100%',
                            backgroundColor: '#2563eb',
                            color: 'white',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            fontSize: '1rem',
                            fontWeight: '600',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Continue with {selectedOrders.length} {selectedOrders.length === 1 ? 'order' : 'orders'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default AreaOrders;
