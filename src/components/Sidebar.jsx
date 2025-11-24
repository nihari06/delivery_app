import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Shield, CreditCard, Users, BookOpen, Receipt, Settings, ChevronRight } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Sidebar = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const { userData } = useUser();

    const menuItems = [
        { icon: Shield, label: 'Insurance', path: '/insurance' },
        { icon: CreditCard, label: 'Cash Deposit', path: '/cash-deposit' },
        { icon: Users, label: 'Refer & Earn', badge: 'Upto ₹750/ referral', path: '/refer-earn' },
        { icon: BookOpen, label: 'Gurukul', path: '/gurukul' },
        { icon: Receipt, label: 'Payment Transactions', path: '/payment-transactions' },
        { icon: Settings, label: 'App Settings', path: '/settings' }
    ];

    const handleMenuClick = (path) => {
        navigate(path);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    zIndex: 999
                }}
            />

            {/* Sidebar */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '280px',
                backgroundColor: 'white',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)'
            }}>
                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.5rem'
                    }}
                >
                    <X size={24} color="#6b7280" />
                </button>

                {/* Profile Section */}
                <div
                    onClick={() => handleMenuClick('/profile')}
                    style={{
                        backgroundColor: '#2563eb',
                        padding: '1.5rem',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        marginBottom: '0.5rem'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem'
                        }}>
                            👤
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                marginBottom: '0.25rem'
                            }}>{userData.name || 'Guest User'}</h3>
                            <p style={{
                                fontSize: '0.8rem',
                                opacity: 0.9
                            }}>Partner ID: {userData.partnerId}</p>
                            <p style={{
                                fontSize: '0.75rem',
                                opacity: 0.8
                            }}>Group: {userData.group}</p>
                            <p style={{
                                fontSize: '0.75rem',
                                opacity: 0.8
                            }}>Joined since: {userData.joinedDate}</p>
                        </div>
                        <ChevronRight size={20} />
                    </div>
                </div>

                {/* Menu Items */}
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '1rem 0'
                }}>
                    {menuItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={index}
                                onClick={() => handleMenuClick(item.path)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem 1.5rem',
                                    border: 'none',
                                    backgroundColor: 'transparent',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    borderBottom: '1px solid #f3f4f6'
                                }}
                            >
                                <Icon size={20} color="#6b7280" />
                                <span style={{
                                    flex: 1,
                                    fontSize: '0.95rem',
                                    color: '#374151'
                                }}>{item.label}</span>
                                {item.badge && (
                                    <span style={{
                                        fontSize: '0.75rem',
                                        color: '#ef4444',
                                        fontWeight: '500'
                                    }}>{item.badge}</span>
                                )}
                            </button>
                        );
                    })}

                    {/* Sign Out */}
                    <button
                        onClick={() => {
                            navigate('/login');
                            onClose();
                        }}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 1.5rem',
                            border: 'none',
                            backgroundColor: 'transparent',
                            cursor: 'pointer',
                            textAlign: 'left',
                            borderBottom: '1px solid #f3f4f6'
                        }}
                    >
                        <span style={{ fontSize: '1.25rem' }}>🚪</span>
                        <span style={{
                            flex: 1,
                            fontSize: '0.95rem',
                            color: '#ef4444',
                            fontWeight: '600'
                        }}>Sign out</span>
                    </button>
                </div>

                {/* Footer */}
                <div style={{
                    padding: '1rem',
                    borderTop: '1px solid #e5e7eb',
                    textAlign: 'center'
                }}>
                    <p
                        onClick={() => handleMenuClick('/documents')}
                        style={{
                            fontSize: '0.8rem',
                            color: '#2563eb',
                            marginBottom: '0.5rem',
                            cursor: 'pointer'
                        }}
                    >Documents</p>
                    <p
                        onClick={() => handleMenuClick('/terms-conditions')}
                        style={{
                            fontSize: '0.8rem',
                            color: '#2563eb',
                            marginBottom: '0.25rem',
                            cursor: 'pointer'
                        }}
                    >Terms & Conditions</p>
                    <p style={{
                        fontSize: '0.75rem',
                        color: '#9ca3af'
                    }}>Version 24.6</p>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
