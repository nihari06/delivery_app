import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Receipt, Download } from 'lucide-react';

const PaymentTransactions = () => {
    const navigate = useNavigate();

    const transactions = [
        {
            id: 'TXN001234',
            date: '22 Nov 2023',
            type: 'Earnings Payout',
            amount: '₹450',
            status: 'Success',
            method: 'Bank Transfer'
        },
        {
            id: 'TXN001233',
            date: '20 Nov 2023',
            type: 'Earnings Payout',
            amount: '₹380',
            status: 'Success',
            method: 'UPI'
        },
        {
            id: 'TXN001232',
            date: '19 Nov 2023',
            type: 'Cash Deposit',
            amount: '₹500',
            status: 'Success',
            method: 'Cash'
        },
        {
            id: 'TXN001231',
            date: '18 Nov 2023',
            type: 'Earnings Payout',
            amount: '₹520',
            status: 'Success',
            method: 'Bank Transfer'
        },
        {
            id: 'TXN001230',
            date: '17 Nov 2023',
            type: 'Bonus Credit',
            amount: '₹200',
            status: 'Success',
            method: 'Wallet'
        },
        {
            id: 'TXN001229',
            date: '16 Nov 2023',
            type: 'Earnings Payout',
            amount: '₹410',
            status: 'Success',
            method: 'UPI'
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
                }}>Payment Transactions</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Summary Card */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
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
                            }}>Total Received</div>
                            <div style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: '#16a34a'
                            }}>₹2,460</div>
                        </div>
                        <div>
                            <div style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem'
                            }}>This Month</div>
                            <div style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: '#2563eb'
                            }}>₹1,350</div>
                        </div>
                    </div>
                </div>

                {/* Transactions List */}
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
                    }}>Transaction History</h3>

                    {transactions.map((txn, index) => (
                        <div
                            key={index}
                            style={{
                                paddingBottom: index < transactions.length - 1 ? '1rem' : 0,
                                marginBottom: index < transactions.length - 1 ? '1rem' : 0,
                                borderBottom: index < transactions.length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '0.5rem'
                            }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontSize: '0.95rem',
                                        fontWeight: '600',
                                        color: '#111827',
                                        marginBottom: '0.25rem'
                                    }}>{txn.type}</div>
                                    <div style={{
                                        fontSize: '0.8rem',
                                        color: '#6b7280',
                                        marginBottom: '0.25rem'
                                    }}>{txn.date}</div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        color: '#9ca3af'
                                    }}>ID: {txn.id}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{
                                        fontSize: '1.1rem',
                                        fontWeight: '700',
                                        color: '#16a34a',
                                        marginBottom: '0.25rem'
                                    }}>{txn.amount}</div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        color: '#16a34a',
                                        backgroundColor: '#dcfce7',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '0.25rem',
                                        display: 'inline-block',
                                        marginBottom: '0.25rem'
                                    }}>{txn.status}</div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        color: '#6b7280'
                                    }}>{txn.method}</div>
                                </div>
                            </div>
                            <button
                                style={{
                                    backgroundColor: '#f3f4f6',
                                    border: 'none',
                                    padding: '0.5rem 0.75rem',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.8rem',
                                    color: '#374151',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.375rem'
                                }}
                            >
                                <Download size={14} />
                                Download Receipt
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PaymentTransactions;
