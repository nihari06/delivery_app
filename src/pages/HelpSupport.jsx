import React, { useState } from 'react';
import { ArrowLeft, Phone, Mail, MessageCircle, HelpCircle, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HelpSupport = () => {
    const navigate = useNavigate();
    const [expandedFaq, setExpandedFaq] = useState(null);

    const faqs = [
        {
            question: 'How do I start accepting orders?',
            answer: 'After completing face verification, toggle the switch to "Online" mode. You will then start receiving order notifications in your selected delivery area.'
        },
        {
            question: 'How do I change my delivery area?',
            answer: 'Go to the Select Area page from the dashboard. You can choose any area where orders are available and switch between areas anytime.'
        },
        {
            question: 'When will I receive my earnings?',
            answer: 'Earnings are processed weekly. You can withdraw your earnings anytime from the Earnings page using UPI or bank transfer.'
        },
        {
            question: 'What if I cannot complete a delivery?',
            answer: 'Contact support immediately through the app. You can also mark the order with an issue and our team will assist you.'
        },
        {
            question: 'How do I update my bank details?',
            answer: 'Go to Profile > Bank Details to update your account information. Changes will be verified within 24 hours.'
        }
    ];

    const contactOptions = [
        {
            icon: Phone,
            title: 'Call Support',
            subtitle: '+91 1800-123-4567',
            color: '#22c55e',
            action: () => window.location.href = 'tel:+911800123456 7'
        },
        {
            icon: Mail,
            title: 'Email Us',
            subtitle: 'support@delivery.com',
            color: '#3b82f6',
            action: () => window.location.href = 'mailto:support@delivery.com'
        },
        {
            icon: MessageCircle,
            title: 'Live Chat',
            subtitle: 'Available 24/7',
            color: '#8b5cf6',
            action: () => alert('Opening live chat...')
        }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            paddingBottom: '2rem'
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: '#2563eb',
                padding: '1.5rem',
                color: 'white'
            }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        marginBottom: '1rem',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem'
                }}>Help & Support</h1>
                <p style={{
                    fontSize: '0.9rem',
                    opacity: 0.9
                }}>We're here to help you 24/7</p>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Contact Options */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Contact Us</h2>

                    {contactOptions.map((option, index) => (
                        <div
                            key={index}
                            onClick={option.action}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: '1rem',
                                borderRadius: '0.5rem',
                                marginBottom: index < contactOptions.length - 1 ? '0.75rem' : 0,
                                backgroundColor: '#f9fafb',
                                cursor: 'pointer',
                                transition: 'transform 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                backgroundColor: `${option.color}20`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                <option.icon size={24} color={option.color} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    color: '#111827',
                                    marginBottom: '0.25rem'
                                }}>{option.title}</h3>
                                <p style={{
                                    fontSize: '0.85rem',
                                    color: '#6b7280'
                                }}>{option.subtitle}</p>
                            </div>
                            <ChevronRight size={20} color="#9ca3af" />
                        </div>
                    ))}
                </div>

                {/* FAQs */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '1rem'
                    }}>
                        <HelpCircle size={20} color="#2563eb" />
                        <h2 style={{
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            color: '#111827'
                        }}>Frequently Asked Questions</h2>
                    </div>

                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            style={{
                                borderBottom: index < faqs.length - 1 ? '1px solid #e5e7eb' : 'none',
                                paddingBottom: '1rem',
                                marginBottom: index < faqs.length - 1 ? '1rem' : 0
                            }}
                        >
                            <button
                                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    background: 'none',
                                    border: 'none',
                                    padding: 0,
                                    cursor: 'pointer',
                                    textAlign: 'left'
                                }}
                            >
                                <h3 style={{
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    color: '#111827',
                                    flex: 1
                                }}>{faq.question}</h3>
                                <ChevronRight
                                    size={20}
                                    color="#6b7280"
                                    style={{
                                        transform: expandedFaq === index ? 'rotate(90deg)' : 'rotate(0deg)',
                                        transition: 'transform 0.2s'
                                    }}
                                />
                            </button>
                            {expandedFaq === index && (
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: '#6b7280',
                                    marginTop: '0.75rem',
                                    lineHeight: '1.5'
                                }}>{faq.answer}</p>
                            )}
                        </div>
                    ))}
                </div>

                {/* App Version */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '2rem',
                    color: '#9ca3af',
                    fontSize: '0.85rem'
                }}>
                    <p>Delivery Partner App v1.0.0</p>
                    <p style={{ marginTop: '0.25rem' }}>© 2024 Delivery Services</p>
                </div>
            </div>
        </div>
    );
};

export default HelpSupport;
