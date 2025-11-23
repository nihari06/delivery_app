import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { useUser } from '../context/UserContext';

const CreateAccount = () => {
    const navigate = useNavigate();
    const { updateUserData } = useUser();
    const [passbookImage, setPassbookImage] = useState(null);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        vehicleNumber: '',
        licenseNumber: '',
        bankAccount: '',
        ifscCode: ''
    });

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPassbookImage(reader.result);
                setError(''); // Clear error when image is uploaded
            };
            reader.readAsDataURL(file);
        }
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setError(''); // Clear error when user types
    };

    const handleCreate = () => {
        // Validate all required fields
        if (!formData.fullName.trim()) {
            setError('Please enter your full name');
            return;
        }
        if (!formData.email.trim()) {
            setError('Please enter your email address');
            return;
        }
        if (!formData.vehicleNumber.trim()) {
            setError('Please enter your vehicle number');
            return;
        }
        if (!formData.licenseNumber.trim()) {
            setError('Please enter your license number');
            return;
        }
        if (!formData.bankAccount.trim()) {
            setError('Please enter your bank account number');
            return;
        }
        if (!formData.ifscCode.trim()) {
            setError('Please enter your IFSC code');
            return;
        }
        if (!passbookImage) {
            setError('Please upload your bank passbook image');
            return;
        }

        // Save user data to context
        updateUserData({
            name: formData.fullName,
            email: formData.email
        });
        navigate('/verify-otp');
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            padding: '1rem',
            paddingBottom: '2rem'
        }}>
            <h1 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem',
                marginTop: '1rem'
            }}>Create Account</h1>
            <p style={{
                fontSize: '0.9rem',
                color: '#6b7280',
                marginBottom: '1.5rem'
            }}>Fill in your details to get started</p>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                padding: '1.25rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
                {/* Full Name */}
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>Full Name</label>
                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                {/* Email */}
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                {/* Vehicle Number */}
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>Vehicle Number</label>
                    <input
                        type="text"
                        placeholder="Enter vehicle number"
                        value={formData.vehicleNumber}
                        onChange={(e) => handleChange('vehicleNumber', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                {/* License Number */}
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>License Number</label>
                    <input
                        type="text"
                        placeholder="Enter license number"
                        value={formData.licenseNumber}
                        onChange={(e) => handleChange('licenseNumber', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                {/* Bank Account */}
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>Bank Account Number</label>
                    <input
                        type="text"
                        placeholder="Enter bank account number"
                        value={formData.bankAccount}
                        onChange={(e) => handleChange('bankAccount', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                {/* IFSC Code */}
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>IFSC Code</label>
                    <input
                        type="text"
                        placeholder="Enter IFSC code"
                        value={formData.ifscCode}
                        onChange={(e) => handleChange('ifscCode', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #d1d5db',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                {/* Bank Passbook Upload */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '0.5rem'
                    }}>Bank Passbook (Upload Image)</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        id="passbook-upload"
                    />

                    <label
                        htmlFor="passbook-upload"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '2rem',
                            border: '2px dashed #d1d5db',
                            borderRadius: '0.5rem',
                            cursor: 'pointer',
                            backgroundColor: '#f9fafb'
                        }}
                    >
                        {passbookImage ? (
                            <img
                                src={passbookImage}
                                alt="Passbook"
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '200px',
                                    borderRadius: '0.5rem'
                                }}
                            />
                        ) : (
                            <>
                                <Upload size={32} color="#9ca3af" />
                                <p style={{
                                    marginTop: '0.5rem',
                                    fontSize: '0.9rem',
                                    color: '#6b7280'
                                }}>Click to upload passbook image</p>
                                <p style={{
                                    fontSize: '0.75rem',
                                    color: '#9ca3af',
                                    marginTop: '0.25rem'
                                }}>PNG, JPG up to 5MB</p>
                            </>
                        )}
                    </label>
                </div>

                {/* Error Message */}
                {error && (
                    <div style={{
                        backgroundColor: '#fee2e2',
                        color: '#dc2626',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.9rem',
                        marginBottom: '1rem',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}

                <button
                    onClick={handleCreate}
                    style={{
                        width: '100%',
                        backgroundColor: '#2563eb',
                        color: 'white',
                        padding: '0.875rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    Create Account
                </button>
            </div>
        </div>
    );
};

export default CreateAccount;
