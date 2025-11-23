import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, FileText, AlertCircle } from 'lucide-react';

const Insurance = () => {
    const navigate = useNavigate();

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
                }}>Insurance</h1>
            </div>

            {/* Content */}
            <div style={{ padding: '1rem' }}>
                {/* Insurance Status */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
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
                            backgroundColor: '#dbeafe',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Shield size={28} color="#2563eb" />
                        </div>
                        <div>
                            <h2 style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#111827',
                                marginBottom: '0.25rem'
                            }}>Personal Accident Insurance</h2>
                            <div style={{
                                fontSize: '0.85rem',
                                color: '#22c55e',
                                fontWeight: '600'
                            }}>● Active</div>
                        </div>
                    </div>

                    <div style={{
                        backgroundColor: '#f9fafb',
                        borderRadius: '0.5rem',
                        padding: '1rem',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1rem'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem'
                                }}>Policy Number</div>
                                <div style={{
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#111827'
                                }}>PA2023456789</div>
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem'
                                }}>Coverage Amount</div>
                                <div style={{
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#111827'
                                }}>₹5,00,000</div>
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem'
                                }}>Valid From</div>
                                <div style={{
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#111827'
                                }}>01 June 2023</div>
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem'
                                }}>Valid Until</div>
                                <div style={{
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#111827'
                                }}>31 May 2024</div>
                            </div>
                        </div>
                    </div>

                    <button
                        style={{
                            width: '100%',
                            backgroundColor: '#2563eb',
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
                        <FileText size={18} />
                        View Policy Document
                    </button>
                </div>

                {/* Coverage Details */}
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
                    }}>Coverage Details</h3>

                    {[
                        { title: 'Accidental Death', amount: '₹5,00,000' },
                        { title: 'Permanent Total Disability', amount: '₹5,00,000' },
                        { title: 'Permanent Partial Disability', amount: 'Up to ₹2,50,000' },
                        { title: 'Temporary Total Disability', amount: '₹2,500/week (Max 100 weeks)' },
                        { title: 'Medical Expenses', amount: 'Up to ₹50,000' }
                    ].map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: index < 4 ? '0.75rem' : 0,
                                marginBottom: index < 4 ? '0.75rem' : 0,
                                borderBottom: index < 4 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div style={{
                                fontSize: '0.9rem',
                                color: '#374151'
                            }}>{item.title}</div>
                            <div style={{
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                color: '#111827'
                            }}>{item.amount}</div>
                        </div>
                    ))}
                </div>

                {/* Important Note */}
                <div style={{
                    backgroundColor: '#fef3c7',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    border: '1px solid #fbbf24',
                    display: 'flex',
                    gap: '0.75rem'
                }}>
                    <AlertCircle size={20} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                        <div style={{
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            color: '#92400e',
                            marginBottom: '0.25rem'
                        }}>Important Note</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#92400e',
                            lineHeight: '1.4'
                        }}>
                            This insurance is valid only while you are on active duty as a delivery partner.
                            Please contact support for any claims or queries.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Insurance;
