import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const TermsConditions = () => {
    const navigate = useNavigate();

    const terms = [
        {
            title: '1. Acceptance of Terms',
            content: 'By accessing and using this delivery partner application, you accept and agree to be bound by the terms and provision of this agreement.'
        },
        {
            title: '2. Delivery Partner Obligations',
            content: 'As a delivery partner, you agree to: (a) Maintain professional conduct at all times, (b) Deliver orders within the specified time frame, (c) Handle food items with care and hygiene, (d) Wear proper identification while on duty, (e) Follow all traffic rules and regulations.'
        },
        {
            title: '3. Payment Terms',
            content: 'Payments will be processed weekly based on completed deliveries. The company reserves the right to withhold payment in case of any disputes or violations. All earnings are subject to applicable taxes and deductions.'
        },
        {
            title: '4. Insurance Coverage',
            content: 'The company provides personal accident insurance coverage for all active delivery partners. Coverage is valid only during active duty hours. Partners must report any accidents immediately.'
        },
        {
            title: '5. Termination',
            content: 'Either party may terminate this agreement with 15 days notice. The company reserves the right to terminate immediately in case of serious violations or misconduct.'
        },
        {
            title: '6. Data Privacy',
            content: 'We collect and process personal data in accordance with applicable data protection laws. Your data will be used only for service delivery and improvement purposes.'
        },
        {
            title: '7. Liability',
            content: 'The delivery partner is responsible for any damage or loss of items during delivery. The company is not liable for any personal injuries or vehicle damage except as covered under insurance.'
        },
        {
            title: '8. Code of Conduct',
            content: 'Partners must maintain professional behavior, respect customer privacy, avoid discrimination, and report any issues or concerns to management immediately.'
        }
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
                }}>Terms and Conditions</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    marginBottom: '1rem'
                }}>
                    <p style={{
                        fontSize: '0.85rem',
                        color: '#6b7280',
                        marginBottom: '1rem',
                        lineHeight: '1.5'
                    }}>
                        Last updated: June 15, 2023
                    </p>
                    <p style={{
                        fontSize: '0.9rem',
                        color: '#374151',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem'
                    }}>
                        Please read these terms and conditions carefully before using our delivery partner services.
                        These terms govern your relationship with our company as a delivery partner.
                    </p>

                    {terms.map((term, index) => (
                        <div
                            key={index}
                            style={{
                                marginBottom: index < terms.length - 1 ? '1.5rem' : 0
                            }}
                        >
                            <h3 style={{
                                fontSize: '0.95rem',
                                fontWeight: '600',
                                color: '#111827',
                                marginBottom: '0.5rem'
                            }}>{term.title}</h3>
                            <p style={{
                                fontSize: '0.85rem',
                                color: '#374151',
                                lineHeight: '1.6'
                            }}>{term.content}</p>
                        </div>
                    ))}
                </div>

                <div style={{
                    backgroundColor: '#fef3c7',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    border: '1px solid #fbbf24'
                }}>
                    <p style={{
                        fontSize: '0.85rem',
                        color: '#92400e',
                        lineHeight: '1.5'
                    }}>
                        By continuing to use this application, you acknowledge that you have read, understood,
                        and agree to be bound by these terms and conditions.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;
