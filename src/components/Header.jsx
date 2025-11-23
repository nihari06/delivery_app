import React from 'react';
import { Menu } from 'lucide-react';

const Header = ({ userName, phone, isOnline, onToggleOnline, onMenuClick }) => {
    return (
        <div style={{
            backgroundColor: '#2563eb',
            padding: '1rem 1.5rem',
            color: 'white'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.75rem'
            }}>
                <button
                    onClick={onMenuClick}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        padding: '0.5rem'
                    }}
                >
                    <Menu size={24} />
                </button>

                <button
                    onClick={onToggleOnline}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        borderRadius: '1rem',
                        padding: '0.5rem 1rem',
                        color: 'white',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                    }}
                >
                    <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: isOnline ? '#22c55e' : '#ef4444'
                    }} />
                    <span>{isOnline ? 'Online' : 'Offline'}</span>
                </button>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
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
                <div>
                    <h2 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        marginBottom: '0.25rem'
                    }}>{userName}</h2>
                    <p style={{
                        fontSize: '0.85rem',
                        opacity: 0.9
                    }}>{phone}</p>
                </div>
            </div>
        </div>
    );
};

export default Header;
