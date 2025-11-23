import React, { useState } from 'react';
import { Power, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Sidebar from '../components/Sidebar';

const Offline = () => {
    const navigate = useNavigate();
    const { userData } = useUser();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div style={{
            backgroundColor: '#111827',
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            color: 'white',
            padding: '1.5rem'
        }}>
            {/* Header */}
            <div style={{ marginBottom: 'auto' }}>
                <button
                    onClick={() => setSidebarOpen(true)}
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer'
                    }}
                >
                    <Menu size={24} color="white" />
                </button>
            </div>

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main Content */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: 'auto'
            }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    backgroundColor: '#374151',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
                }}>
                    <Power size={60} color="#9ca3af" />
                </div>

                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '0.75rem',
                    textAlign: 'center'
                }}>You're Offline</h1>

                <p style={{
                    fontSize: '0.95rem',
                    color: '#6b7280',
                    textAlign: 'center',
                    lineHeight: '1.6',
                    marginBottom: '2rem',
                    maxWidth: '320px'
                }}>
                    You are currently offline and won't receive any new delivery orders.
                    Toggle online when you're ready to start accepting orders again.
                    Your earnings and statistics will be saved.
                </p>

                {/* Toggle */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '2rem'
                }}>
                    <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Offline</span>
                    <div
                        style={{
                            width: '48px',
                            height: '24px',
                            backgroundColor: '#d1d5db',
                            borderRadius: '12px',
                            position: 'relative',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{
                            width: '20px',
                            height: '20px',
                            backgroundColor: 'white',
                            borderRadius: '50%',
                            position: 'absolute',
                            top: '2px',
                            left: '2px',
                            transition: 'transform 0.2s'
                        }} />
                    </div>
                    <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Online</span>
                </div>

                <button
                    onClick={() => navigate('/face-verification')}
                    style={{
                        width: '200px',
                        backgroundColor: '#2563eb',
                        color: 'white',
                        padding: '0.875rem',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        marginBottom: '3rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                >
                    Go Online
                </button>

                <div style={{
                    textAlign: 'center',
                    color: '#9ca3af',
                    fontSize: '0.9rem',
                    lineHeight: '1.5'
                }}>
                    <p>Delivery Partner: {userData.name || 'Guest User'}</p>
                    <p>ID: {userData.partnerId}</p>
                </div>
            </div>
        </div>
    );
};

export default Offline;
