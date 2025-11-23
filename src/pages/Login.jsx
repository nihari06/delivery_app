import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bike } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Login = () => {
    const navigate = useNavigate();
    const { updateUserData } = useUser();
    const [phone, setPhone] = useState('');

    const handleContinue = () => {
        // Save phone to context
        updateUserData({ phone });
        navigate('/create-account');
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '2rem 1rem',
            height: '100vh',
            width: '100%'
        }}>
            {/* Logo Section */}
            <div style={{
                marginTop: '4rem',
                marginBottom: '2rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#1d4ed8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                    <Bike size={40} color="white" />
                </div>
                <h1 style={{
                    fontSize: '1.25rem',
                    fontWeight: '500',
                    color: '#1f2937',
                    marginBottom: '0.5rem'
                }}>Delivery Partner Login</h1>
                <p style={{
                    fontSize: '0.95rem',
                    color: '#6b7280'
                }}>Enter your phone number to continue</p>
            </div>

            {/* Card Section */}
            <div style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '1rem',
                width: '100%',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
            }}>
                <label style={{
                    display: 'block',
                    fontSize: '0.95rem',
                    color: '#4b5563',
                    marginBottom: '0.75rem'
                }}>Phone Number</label>

                <input
                    type="tel"
                    placeholder="Enter mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={10}
                    style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e5e7eb',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        backgroundColor: '#f3f4f6',
                        color: '#1f2937',
                        outline: 'none',
                        marginBottom: '1.5rem'
                    }}
                />

                <button
                    onClick={handleContinue}
                    style={{
                        width: '100%',
                        backgroundColor: '#1d4ed8',
                        color: 'white',
                        padding: '0.875rem',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    Continue
                </button>
            </div>

            {/* Footer */}
            <p style={{
                marginTop: '2rem',
                textAlign: 'center',
                fontSize: '0.8rem',
                color: '#6b7280',
                lineHeight: '1.4',
                maxWidth: '300px'
            }}>
                By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
        </div>
    );
};

export default Login;
