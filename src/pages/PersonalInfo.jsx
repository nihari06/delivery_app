import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PersonalInfo = () => {
    const navigate = useNavigate();

    const userInfo = {
        fullName: 'Narayana Kumar',
        email: 'narayana.kumar@example.com',
        phone: '7993131209',
        vehicleNumber: 'TS09AB1234',
        licenseNumber: 'TN1234567890',
        bankAccount: '1234567890123456',
        ifscCode: 'SBIN0001234',
        address: 'Flat 301, Phoenix Apartments, Madhapur, Hyderabad - 500081',
        emergencyContact: '9876543210',
        bloodGroup: 'O+'
    };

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
                }}>Personal Information</h1>
            </div>

            {/* Content */}
            <div style={{ padding: '1rem' }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    {Object.entries(userInfo).map(([key, value], index) => (
                        <div
                            key={key}
                            style={{
                                paddingBottom: index < Object.keys(userInfo).length - 1 ? '1rem' : 0,
                                marginBottom: index < Object.keys(userInfo).length - 1 ? '1rem' : 0,
                                borderBottom: index < Object.keys(userInfo).length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem',
                                textTransform: 'capitalize'
                            }}>
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                            </div>
                            <div style={{
                                fontSize: '0.95rem',
                                color: '#111827',
                                fontWeight: '500'
                            }}>
                                {value}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PersonalInfo;
