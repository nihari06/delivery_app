import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Wallet, TrendingUp, Calendar, AlertCircle } from 'lucide-react';

const CashDeposit = () => {
    const navigate = useNavigate();

    const transactions = [
        { date: '22 Nov 2023', amount: '₹500', type: 'Deposit', status: 'Completed', method: 'Cash' },
        { date: '20 Nov 2023', amount: '₹300', type: 'Deposit', status: 'Completed', method: 'Cash' },
        { date: '18 Nov 2023', amount: '₹450', type: 'Deposit', status: 'Completed', method: 'Cash' },
        { date: '15 Nov 2023', amount: '₹600', type: 'Deposit', status: 'Completed', method: 'Cash' }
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
                }}>Cash Deposit</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Current Balance */}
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
                            backgroundColor: '#dbeafe',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Wallet size={28} color="#2563eb" />
                        </div>
                        <div>
                            <div style={{
                                fontSize: '0.85rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem'
                            }}>Available Balance</div>
                            <div style={{
                                fontSize: '1.75rem',
                                fontWeight: '700',
                                color: '#111827'
                            }}>₹1,850</div>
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
                            cursor: 'pointer'
                        }}
                    >
                        Deposit Cash
                    </button>
                </div>

                {/* Info Card */}
                <div style={{
                    backgroundColor: '#fef3c7',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    marginBottom: '1rem',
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
                        }}>Cash Deposit Information</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#92400e',
                            lineHeight: '1.4'
                        }}>
                            Deposit cash collected from COD orders. Minimum deposit: ₹100.
                            Visit nearest collection center or use authorized agents.
                        </div>
                    </div>
                </div>

                {/* Transaction History */}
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
                    }}>Recent Deposits</h3>

                    {transactions.map((txn, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: index < transactions.length - 1 ? '0.75rem' : 0,
                                marginBottom: index < transactions.length - 1 ? '0.75rem' : 0,
                                borderBottom: index < transactions.length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div>
                                <div style={{
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    color: '#111827',
                                    marginBottom: '0.25rem'
                                }}>{txn.date}</div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280'
                                }}>{txn.method} • {txn.type}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{
                                    fontSize: '1rem',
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
                                    display: 'inline-block'
                                }}>{txn.status}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CashDeposit;
