import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Calendar, DollarSign, ChevronRight, CreditCard, Package } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Sidebar from '../components/Sidebar';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';

const Earnings = () => {
    const navigate = useNavigate();
    const { pickedOrders, earnings } = useOrders();
    const { userData } = useUser();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(true);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);

    const handleToggleOnline = () => {
        if (isOnline) {
            navigate('/offline');
        } else {
            navigate('/face-verification');
        }
    };

    const paymentHistory = [
        { date: 'Nov 20, 2023', amount: '₹1250', orders: 15, status: 'Completed' },
        { date: 'Nov 19, 2023', amount: '₹980', orders: 12, status: 'Completed' },
        { date: 'Nov 18, 2023', amount: '₹1150', orders: 14, status: 'Completed' },
        { date: 'Nov 17, 2023', amount: '₹890', orders: 11, status: 'Completed' },
        { date: 'Nov 16, 2023', amount: '₹1050', orders: 13, status: 'Completed' }
    ];

    const WithdrawModal = () => (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'flex-end'
        }}>
            <div style={{
                backgroundColor: 'white',
                borderTopLeftRadius: '1rem',
                borderTopRightRadius: '1rem',
                width: '100%',
                padding: '1.5rem'
            }}>
                <h2 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: '1rem'
                }}>Withdraw Money</h2>

                <button
                    onClick={() => alert('UPI Withdrawal')}
                    style={{
                        width: '100%',
                        backgroundColor: '#f3f4f6',
                        border: '1px solid #e5e7eb',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        marginBottom: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#dbeafe',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <DollarSign size={20} color="#2563eb" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontSize: '0.95rem', fontWeight: '600', color: '#111827' }}>UPI Transfer</div>
                            <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Instant transfer to UPI ID</div>
                        </div>
                    </div>
                    <ChevronRight size={20} color="#6b7280" />
                </button>

                <button
                    onClick={() => alert('Bank Transfer')}
                    style={{
                        width: '100%',
                        backgroundColor: '#f3f4f6',
                        border: '1px solid #e5e7eb',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#dcfce7',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <CreditCard size={20} color="#16a34a" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontSize: '0.95rem', fontWeight: '600', color: '#111827' }}>Bank Transfer</div>
                            <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Transfer to bank account</div>
                        </div>
                    </div>
                    <ChevronRight size={20} color="#6b7280" />
                </button>

                <button
                    onClick={() => setShowWithdrawModal(false)}
                    style={{
                        width: '100%',
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        color: '#6b7280',
                        padding: '0.875rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}
                >
                    Cancel
                </button>
            </div>
        </div>
    );

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            paddingBottom: '5rem'
        }}>
            <Header
                userName={userData.name || 'Guest User'}
                phone={userData.phone || '0000000000'}
                isOnline={isOnline}
                onToggleOnline={handleToggleOnline}
                onMenuClick={() => setSidebarOpen(true)}
            />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div style={{ padding: '1rem' }}>
                {/* Total Earnings Card */}
                <div style={{
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    marginBottom: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    color: 'white'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.75rem'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '0.5rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <TrendingUp size={24} />
                        </div>
                        <div style={{
                            fontSize: '0.9rem',
                            opacity: 0.95
                        }}>Total Earnings</div>
                    </div>
                    <div style={{
                        fontSize: '2.25rem',
                        fontWeight: '700',
                        marginBottom: '1rem'
                    }}>₹8,450</div>
                    <button
                        onClick={() => setShowWithdrawModal(true)}
                        style={{
                            width: '100%',
                            backgroundColor: 'white',
                            color: '#16a34a',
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
                        <CreditCard size={18} />
                        Withdraw ₹1250
                    </button>
                </div>

                {/* Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginBottom: '1rem'
                }}>
                    {/* Today */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '0.75rem',
                        padding: '1.25rem',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.85rem',
                            color: '#2563eb',
                            marginBottom: '0.75rem',
                            fontWeight: '600'
                        }}>
                            <Calendar size={16} />
                            Today
                        </div>
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: '#111827',
                            marginBottom: '0.25rem'
                        }}>₹420</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#6b7280'
                        }}>12 orders</div>
                    </div>

                    {/* This Week */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '0.75rem',
                        padding: '1.25rem',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.85rem',
                            color: '#ec4899',
                            marginBottom: '0.75rem',
                            fontWeight: '600'
                        }}>
                            <TrendingUp size={16} />
                            This Week
                        </div>
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: '#111827',
                            marginBottom: '0.25rem'
                        }}>₹3200</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#6b7280'
                        }}>45 orders</div>
                    </div>

                    {/* This Month */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '0.75rem',
                        padding: '1.25rem',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.85rem',
                            color: '#f97316',
                            marginBottom: '0.75rem',
                            fontWeight: '600'
                        }}>
                            <Calendar size={16} />
                            This Month
                        </div>
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: '#111827',
                            marginBottom: '0.25rem'
                        }}>₹8450</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#6b7280'
                        }}>98 orders</div>
                    </div>

                    {/* Total Orders */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '0.75rem',
                        padding: '1.25rem',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.85rem',
                            color: '#16a34a',
                            marginBottom: '0.75rem',
                            fontWeight: '600'
                        }}>
                            <Package size={16} />
                            Total Orders
                        </div>
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: '#111827',
                            marginBottom: '0.25rem'
                        }}>98</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#6b7280'
                        }}>All time</div>
                    </div>
                </div>

                {/* Incentives Earned */}
                <div style={{
                    background: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
                    borderRadius: '1rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.9rem',
                            marginBottom: '0.5rem',
                            opacity: 0.95
                        }}>
                            <TrendingUp size={18} />
                            Incentives Earned
                        </div>
                        <div style={{
                            fontSize: '0.85rem',
                            opacity: 0.9
                        }}>Complete 5 more deliveries to unlock ₹200 bonus!</div>
                    </div>
                    <div style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        padding: '0.5rem 1rem',
                        borderRadius: '0.5rem',
                        fontSize: '1.1rem',
                        fontWeight: '700'
                    }}>+₹450</div>
                </div>

                {/* Payment History */}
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
                    }}>Payment History</h3>

                    {paymentHistory.map((payment, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: index < paymentHistory.length - 1 ? '0.75rem' : 0,
                                marginBottom: index < paymentHistory.length - 1 ? '0.75rem' : 0,
                                borderBottom: index < paymentHistory.length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div>
                                <div style={{
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    color: '#111827',
                                    marginBottom: '0.25rem'
                                }}>{payment.date}</div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280'
                                }}>{payment.orders} orders</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{
                                    fontSize: '1rem',
                                    fontWeight: '700',
                                    color: '#111827',
                                    marginBottom: '0.25rem'
                                }}>{payment.amount}</div>
                                <div style={{
                                    fontSize: '0.75rem',
                                    color: '#16a34a',
                                    backgroundColor: '#dcfce7',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '0.25rem',
                                    display: 'inline-block'
                                }}>{payment.status}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <BottomNav badge={pickedOrders.length} />
            {showWithdrawModal && <WithdrawModal />}
        </div>
    );
};

export default Earnings;
