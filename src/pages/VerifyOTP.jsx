import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VerifyOTP = () => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [countdown, setCountdown] = useState(30);
    const inputRefs = useRef([]);

    useEffect(() => {
        // Auto-focus first input on mount
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    useEffect(() => {
        // Countdown timer
        if (countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const handleChange = (index, value) => {
        // Only allow numbers
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError(''); // Clear error when user types

        // Auto-advance to next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = () => {
        // Check if all 6 digits are entered
        const otpValue = otp.join('');
        if (otpValue.length !== 6) {
            setError('Please enter all 6 digits');
            return;
        }

        // Navigate to Offline page after OTP verification
        navigate('/offline');
    };

    const isOtpComplete = otp.join('').length === 6;

    return (
        <div style={{
            padding: '1.5rem',
            height: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{ marginBottom: '2rem' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        marginBottom: '1.5rem',
                        color: '#374151',
                        cursor: 'pointer'
                    }}
                >
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{
                    fontSize: '1.75rem',
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: '0.75rem'
                }}>Verify OTP</h1>
                <p style={{
                    color: '#4b5563',
                    fontSize: '1rem',
                    lineHeight: '1.5'
                }}>
                    Enter the 6-digit code sent to<br />
                    +91 7993131209
                </p>
            </div>

            {/* OTP Input Section */}
            <div style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                }}>
                    {[...Array(6)].map((_, i) => (
                        <input
                            key={i}
                            ref={el => inputRefs.current[i] = el}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={otp[i]}
                            onChange={(e) => handleChange(i, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(i, e)}
                            style={{
                                width: '100%',
                                aspectRatio: '1',
                                backgroundColor: '#f3f4f6',
                                borderRadius: '0.5rem',
                                border: otp[i] ? '2px solid #1d4ed8' : '1px solid #e5e7eb',
                                fontSize: '1.5rem',
                                fontWeight: '600',
                                textAlign: 'center',
                                color: '#1f2937',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                        />
                    ))}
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
                    onClick={handleVerify}
                    disabled={!isOtpComplete}
                    style={{
                        width: '100%',
                        backgroundColor: isOtpComplete ? '#1d4ed8' : '#9ca3af',
                        color: 'white',
                        padding: '0.875rem',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        marginBottom: '1.5rem',
                        transition: 'background-color 0.2s',
                        cursor: isOtpComplete ? 'pointer' : 'not-allowed',
                        border: 'none'
                    }}
                >
                    Verify OTP
                </button>

                {countdown > 0 ? (
                    <p style={{
                        textAlign: 'center',
                        color: '#4b5563',
                        fontSize: '0.95rem'
                    }}>
                        Resend OTP in {countdown}s
                    </p>
                ) : (
                    <button
                        onClick={() => {
                            setCountdown(30);
                            setOtp(['', '', '', '', '', '']);
                            setError('');
                        }}
                        style={{
                            width: '100%',
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            textAlign: 'center'
                        }}
                    >
                        Resend OTP
                    </button>
                )}
            </div>
        </div>
    );
};

export default VerifyOTP;
