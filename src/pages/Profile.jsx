import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Camera } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Profile = () => {
    const navigate = useNavigate();
    const { userData } = useUser();

    const menuItems = [
        { icon: '👤', label: 'Personal Info', path: '/personal-info' },
        { icon: '📄', label: 'My Documents', path: '/documents' },
        { icon: '📦', label: 'Shadowfax Kit', path: '/shadowfax-kit' },
        { icon: '❓', label: 'Help & Support', path: '/help-support' },
        { icon: '📋', label: 'Terms and Conditions', path: '/terms-conditions' }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb'
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: 'white',
                padding: '1rem 1.5rem',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
            }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.5rem'
                    }}
                >
                    <ArrowLeft size={24} color="#111827" />
                </button>
                <h1 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#111827'
                }}>My Profile</h1>
            </div>

            {/* Profile Card */}
            <div style={{
                backgroundColor: 'white',
                margin: '1rem',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            backgroundColor: '#2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2rem'
                        }}>
                            👤
                        </div>
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            backgroundColor: '#2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px solid white'
                        }}>
                            <Camera size={12} color="white" />
                        </div>
                    </div>
                    <div>
                        <h2 style={{
                            fontSize: '1.2rem',
                            fontWeight: '600',
                            color: '#111827',
                            marginBottom: '0.25rem'
                        }}>{userData.name || 'Guest User'}</h2>
                        <p style={{
                            fontSize: '0.85rem',
                            color: '#6b7280',
                            marginBottom: '0.125rem'
                        }}>ID: {userData.partnerId}</p>
                        <p style={{
                            fontSize: '0.85rem',
                            color: '#6b7280',
                            marginBottom: '0.125rem'
                        }}>{userData.phone || '1234567890'}</p>
                        <p style={{
                            fontSize: '0.85rem',
                            color: '#6b7280'
                        }}>Group: RIDER</p>
                    </div>
                </div>
            </div>

            {/* Menu Items */}
            <div style={{
                backgroundColor: 'white',
                margin: '0 1rem 1rem 1rem',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
                {menuItems.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => navigate(item.path)}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 1.5rem',
                            border: 'none',
                            backgroundColor: 'white',
                            cursor: 'pointer',
                            textAlign: 'left',
                            borderBottom: index < menuItems.length - 1 ? '1px solid #f3f4f6' : 'none'
                        }}
                    >
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#f3f4f6',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.25rem'
                        }}>
                            {item.icon}
                        </div>
                        <span style={{
                            flex: 1,
                            fontSize: '0.95rem',
                            color: '#374151',
                            fontWeight: '500'
                        }}>{item.label}</span>
                        <ChevronRight size={20} color="#9ca3af" />
                    </button>
                ))}
            </div>

            {/* Whatsapp Opt In */}
            <div style={{
                backgroundColor: 'white',
                margin: '0 1rem 1rem 1rem',
                borderRadius: '0.75rem',
                padding: '1rem 1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#dcfce7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem'
                    }}>
                        💬
                    </div>
                    <span style={{
                        fontSize: '0.95rem',
                        color: '#374151',
                        fontWeight: '500'
                    }}>Whatsapp Opt In</span>
                </div>
                <label style={{
                    position: 'relative',
                    display: 'inline-block',
                    width: '48px',
                    height: '24px'
                }}>
                    <input
                        type="checkbox"
                        defaultChecked
                        style={{
                            opacity: 0,
                            width: 0,
                            height: 0
                        }}
                    />
                    <span style={{
                        position: 'absolute',
                        cursor: 'pointer',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: '#2563eb',
                        borderRadius: '24px',
                        transition: '0.4s'
                    }}>
                        <span style={{
                            position: 'absolute',
                            content: '',
                            height: '18px',
                            width: '18px',
                            right: '3px',
                            bottom: '3px',
                            backgroundColor: 'white',
                            borderRadius: '50%',
                            transition: '0.4s'
                        }} />
                    </span>
                </label>
            </div>

            {/* Sign Out */}
            <div style={{
                backgroundColor: 'white',
                margin: '0 1rem 1rem 1rem',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
                <button
                    onClick={() => navigate('/login')}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem 1.5rem',
                        border: 'none',
                        backgroundColor: 'white',
                        cursor: 'pointer',
                        textAlign: 'left'
                    }}
                >
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#fee2e2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem'
                    }}>
                        🚪
                    </div>
                    <span style={{
                        fontSize: '0.95rem',
                        color: '#ef4444',
                        fontWeight: '600'
                    }}>Sign out</span>
                </button>
            </div>
        </div>
    );
};

export default Profile;
