import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Edit2 } from 'lucide-react';

const PersonalInfo = () => {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(true);

    const [formData, setFormData] = useState({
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
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        alert('Profile information saved successfully!');
        navigate(-1);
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
                        <ArrowLeft size={24} color="#111827" />
                    </button>
                    <h1 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#111827'
                    }}>Personal Information</h1>
                </div>
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.5rem'
                    }}
                >
                    <Edit2 size={20} color="#2563eb" />
                </button>
            </div>

            {/* Content */}
            <div style={{ padding: '1rem' }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    {Object.entries(formData).map(([key, value]) => (
                        <div key={key} style={{ marginBottom: '1rem' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.85rem',
                                color: '#6b7280',
                                marginBottom: '0.5rem',
                                textTransform: 'capitalize'
                            }}>
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                            </label>
                            <input
                                type="text"
                                value={value}
                                onChange={(e) => handleChange(key, e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid #d1d5db',
                                    backgroundColor: 'white',
                                    color: '#111827',
                                    fontSize: '0.95rem'
                                }}
                            />
                        </div>
                    ))}

                    <button
                        onClick={handleSave}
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
                            gap: '0.5rem',
                            marginTop: '1rem'
                        }}
                    >
                        <Save size={18} />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PersonalInfo;
