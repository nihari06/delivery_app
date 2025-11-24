import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, Moon, Save } from 'lucide-react';

const Settings = () => {
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(false);
    const [formData, setFormData] = useState({
        fullName: 'Narayana Kumar',
        email: 'narayana.kumar@example.com',
        phone: '7993131209',
        vehicleNumber: 'TS09AB1234',
        licenseNumber: 'TN1234567890',
        bankAccount: '1234567890123456',
        ifscCode: 'SBIN0001234',
        address: 'Flat 301, Phoenix Apartments, Madhapur, Hyderabad - 500081',
        emergencyContact: '9876543210'
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        alert('Settings saved successfully!');
    };

    const bgColor = darkMode ? '#1f2937' : '#f9fafb';
    const cardBg = darkMode ? '#374151' : 'white';
    const textColor = darkMode ? '#f3f4f6' : '#111827';
    const labelColor = darkMode ? '#9ca3af' : '#6b7280';

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: bgColor
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: cardBg,
                padding: '1rem 1.5rem',
                borderBottom: `1px solid ${darkMode ? '#4b5563' : '#e5e7eb'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                        onClick={() => navigate(-1)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0.5rem'
                        }}
                    >
                        <ArrowLeft size={24} color={textColor} />
                    </button>
                    <h1 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: textColor
                    }}>App Settings</h1>
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: '1rem' }}>
                {/* Theme Toggle */}
                <div style={{
                    backgroundColor: cardBg,
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: textColor,
                        marginBottom: '1rem'
                    }}>Appearance</h2>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            {darkMode ? <Moon size={20} color={textColor} /> : <Sun size={20} color={textColor} />}
                            <span style={{ fontSize: '0.95rem', color: textColor }}>
                                {darkMode ? 'Dark Mode' : 'Light Mode'}
                            </span>
                        </div>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            style={{
                                backgroundColor: darkMode ? '#2563eb' : '#e5e7eb',
                                border: 'none',
                                borderRadius: '1rem',
                                padding: '0.25rem',
                                width: '48px',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                        >
                            <div style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                transform: darkMode ? 'translateX(24px)' : 'translateX(0)',
                                transition: 'transform 0.2s'
                            }} />
                        </button>
                    </div>
                </div>

                {/* Additional Details */}
                <div style={{
                    backgroundColor: cardBg,
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: textColor,
                        marginBottom: '1rem'
                    }}>Additional Details</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '0.75rem',
                            backgroundColor: darkMode ? '#1f2937' : '#f9fafb',
                            borderRadius: '0.5rem'
                        }}>
                            <span style={{ fontSize: '0.9rem', color: textColor }}>App Version</span>
                            <span style={{ fontSize: '0.9rem', color: textColor, fontWeight: '600' }}>24.6</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '0.75rem',
                            backgroundColor: darkMode ? '#1f2937' : '#f9fafb',
                            borderRadius: '0.5rem'
                        }}>
                            <span style={{ fontSize: '0.9rem', color: textColor }}>Language</span>
                            <span style={{ fontSize: '0.9rem', color: textColor, fontWeight: '600' }}>Place</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '0.75rem',
                            backgroundColor: darkMode ? '#1f2937' : '#f9fafb',
                            borderRadius: '0.5rem'
                        }}>
                            <span style={{ fontSize: '0.9rem', color: textColor }}>Notifications</span>
                            <span style={{ fontSize: '0.9rem', color: '#22c55e', fontWeight: '600' }}>Enabled</span>
                        </div>
                    </div>
                </div>

                {/* More Options */}
                <div style={{
                    backgroundColor: cardBg,
                    borderRadius: '0.75rem',
                    overflow: 'hidden',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <button
                        onClick={() => alert('Terms & Conditions')}
                        style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem 1.25rem',
                            border: 'none',
                            backgroundColor: cardBg,
                            borderBottom: `1px solid ${darkMode ? '#4b5563' : '#e5e7eb'}`,
                            cursor: 'pointer',
                            textAlign: 'left'
                        }}
                    >
                        <span style={{ fontSize: '0.95rem', color: textColor }}>Terms & Conditions</span>
                        <span style={{ fontSize: '0.85rem', color: labelColor }}>›</span>
                    </button>
                    <button
                        onClick={() => alert('Privacy Policy')}
                        style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem 1.25rem',
                            border: 'none',
                            backgroundColor: cardBg,
                            borderBottom: `1px solid ${darkMode ? '#4b5563' : '#e5e7eb'}`,
                            cursor: 'pointer',
                            textAlign: 'left'
                        }}
                    >
                        <span style={{ fontSize: '0.95rem', color: textColor }}>Privacy Policy</span>
                        <span style={{ fontSize: '0.85rem', color: labelColor }}>›</span>
                    </button>
                    <button
                        onClick={() => alert('Help & Support')}
                        style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem 1.25rem',
                            border: 'none',
                            backgroundColor: cardBg,
                            borderBottom: `1px solid ${darkMode ? '#4b5563' : '#e5e7eb'}`,
                            cursor: 'pointer',
                            textAlign: 'left'
                        }}
                    >
                        <span style={{ fontSize: '0.95rem', color: textColor }}>Help & Support</span>
                        <span style={{ fontSize: '0.85rem', color: labelColor }}>›</span>
                    </button>
                    <button
                        onClick={() => alert('About')}
                        style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem 1.25rem',
                            border: 'none',
                            backgroundColor: cardBg,
                            cursor: 'pointer',
                            textAlign: 'left'
                        }}
                    >
                        <span style={{ fontSize: '0.95rem', color: textColor }}>About</span>
                        <span style={{ fontSize: '0.85rem', color: labelColor }}>›</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
