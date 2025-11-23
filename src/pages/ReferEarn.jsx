import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Gift, Share2, Copy } from 'lucide-react';

const ReferEarn = () => {
    const navigate = useNavigate();

    const referralCode = 'RAHUL2023';
    const referrals = [
        { name: 'Amit Kumar', status: 'Completed', earnings: '₹750', date: '20 Nov 2023' },
        { name: 'Sneha Reddy', status: 'Completed', earnings: '₹750', date: '18 Nov 2023' },
        { name: 'Vikram Singh', status: 'Pending', earnings: '₹0', date: '15 Nov 2023' }
    ];

    const copyReferralCode = () => {
        navigator.clipboard.writeText(referralCode);
        alert('Referral code copied!');
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb'
        }}>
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
                }}>Refer & Earn</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Earnings Card */}
                <div style={{
                    background: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    color: 'white',
                    marginBottom: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Gift size={28} />
                        </div>
                        <div>
                            <div style={{
                                fontSize: '0.85rem',
                                opacity: 0.9,
                                marginBottom: '0.25rem'
                            }}>Total Referral Earnings</div>
                            <div style={{
                                fontSize: '1.75rem',
                                fontWeight: '700'
                            }}>₹1,500</div>
                        </div>
                    </div>
                    <div style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        borderRadius: '0.5rem',
                        padding: '0.75rem',
                        fontSize: '0.85rem'
                    }}>
                        <strong>Earn ₹750</strong> for each successful referral!
                    </div>
                </div>

                {/* Referral Code */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Your Referral Code</h3>

                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            flex: 1,
                            backgroundColor: '#f3f4f6',
                            border: '2px dashed #d1d5db',
                            borderRadius: '0.5rem',
                            padding: '1rem',
                            textAlign: 'center'
                        }}>
                            <div style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: '#7c3aed',
                                letterSpacing: '0.1em'
                            }}>{referralCode}</div>
                        </div>
                        <button
                            onClick={copyReferralCode}
                            style={{
                                backgroundColor: '#7c3aed',
                                color: 'white',
                                border: 'none',
                                padding: '0 1.25rem',
                                borderRadius: '0.5rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Copy size={18} />
                            Copy
                        </button>
                    </div>

                    <button
                        style={{
                            width: '100%',
                            backgroundColor: '#16a34a',
                            color: 'white',
                            border: 'none',
                            padding: '0.875rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <Share2 size={18} />
                        Share Referral Code
                    </button>
                </div>

                {/* How it Works */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>How it Works</h3>

                    {[
                        { step: '1', text: 'Share your referral code with friends' },
                        { step: '2', text: 'They sign up using your code' },
                        { step: '3', text: 'They complete 10 deliveries' },
                        { step: '4', text: 'You earn ₹750 per referral!' }
                    ].map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                gap: '1rem',
                                marginBottom: index < 3 ? '0.75rem' : 0
                            }}
                        >
                            <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                backgroundColor: '#f3e8ff',
                                color: '#7c3aed',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '700',
                                flexShrink: 0
                            }}>{item.step}</div>
                            <div style={{
                                fontSize: '0.9rem',
                                color: '#374151',
                                paddingTop: '0.375rem'
                            }}>{item.text}</div>
                        </div>
                    ))}
                </div>

                {/* Referral History */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Your Referrals ({referrals.length})</h3>

                    {referrals.map((ref, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: index < referrals.length - 1 ? '0.75rem' : 0,
                                marginBottom: index < referrals.length - 1 ? '0.75rem' : 0,
                                borderBottom: index < referrals.length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div>
                                <div style={{
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    color: '#111827',
                                    marginBottom: '0.25rem'
                                }}>{ref.name}</div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280'
                                }}>{ref.date}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{
                                    fontSize: '1rem',
                                    fontWeight: '700',
                                    color: ref.status === 'Completed' ? '#16a34a' : '#6b7280',
                                    marginBottom: '0.25rem'
                                }}>{ref.earnings}</div>
                                <div style={{
                                    fontSize: '0.75rem',
                                    color: ref.status === 'Completed' ? '#16a34a' : '#d97706',
                                    backgroundColor: ref.status === 'Completed' ? '#dcfce7' : '#fef3c7',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '0.25rem',
                                    display: 'inline-block'
                                }}>{ref.status}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReferEarn;
