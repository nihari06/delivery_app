import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, CheckCircle } from 'lucide-react';

const ShadowfaxKit = () => {
    const navigate = useNavigate();

    const kitItems = [
        { name: 'Delivery Bag (Insulated)', status: 'Received', date: '15 Jun 2023' },
        { name: 'T-Shirt (2 pcs)', status: 'Received', date: '15 Jun 2023' },
        { name: 'ID Card', status: 'Received', date: '15 Jun 2023' },
        { name: 'Phone Holder', status: 'Received', date: '15 Jun 2023' },
        { name: 'Raincoat', status: 'Received', date: '15 Jun 2023' },
        { name: 'Helmet Sticker', status: 'Received', date: '15 Jun 2023' }
    ];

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
                }}>Shadowfax Kit</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Kit Status */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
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
                            backgroundColor: '#dcfce7',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Package size={28} color="#16a34a" />
                        </div>
                        <div>
                            <h2 style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#111827',
                                marginBottom: '0.25rem'
                            }}>Delivery Partner Kit</h2>
                            <div style={{
                                fontSize: '0.85rem',
                                color: '#16a34a',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.375rem'
                            }}>
                                <CheckCircle size={16} />
                                All Items Received
                            </div>
                        </div>
                    </div>
                    <div style={{
                        backgroundColor: '#f9fafb',
                        borderRadius: '0.5rem',
                        padding: '0.875rem',
                        fontSize: '0.85rem',
                        color: '#374151'
                    }}>
                        <strong>Kit ID:</strong> KIT-DB176388-2023<br />
                        <strong>Issued Date:</strong> 15 June 2023
                    </div>
                </div>

                {/* Kit Items */}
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
                    }}>Kit Items ({kitItems.length})</h3>

                    {kitItems.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: index < kitItems.length - 1 ? '0.75rem' : 0,
                                marginBottom: index < kitItems.length - 1 ? '0.75rem' : 0,
                                borderBottom: index < kitItems.length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div>
                                <div style={{
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#111827',
                                    marginBottom: '0.25rem'
                                }}>{item.name}</div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280'
                                }}>{item.date}</div>
                            </div>
                            <div style={{
                                fontSize: '0.75rem',
                                color: '#16a34a',
                                backgroundColor: '#dcfce7',
                                padding: '0.375rem 0.75rem',
                                borderRadius: '0.375rem',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.375rem'
                            }}>
                                <CheckCircle size={14} />
                                {item.status}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Care Instructions */}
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
                    }}>Care Instructions</h3>

                    {[
                        'Keep delivery bag clean and sanitized',
                        'Wear ID card at all times during delivery',
                        'Report any damaged items immediately',
                        'Return kit items if leaving the company'
                    ].map((instruction, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                gap: '0.75rem',
                                marginBottom: index < 3 ? '0.75rem' : 0,
                                alignItems: 'flex-start'
                            }}
                        >
                            <div style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                backgroundColor: '#2563eb',
                                marginTop: '0.5rem',
                                flexShrink: 0
                            }}></div>
                            <div style={{
                                fontSize: '0.9rem',
                                color: '#374151',
                                lineHeight: '1.5'
                            }}>{instruction}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShadowfaxKit;
