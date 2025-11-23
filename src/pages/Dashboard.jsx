import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Sidebar from '../components/Sidebar';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';

const Dashboard = () => {
    const navigate = useNavigate();
    const { pickedOrders, deliveredOrders } = useOrders();
    const { userData } = useUser();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(true);

    const handleToggleOnline = () => {
        if (isOnline) {
            navigate('/offline');
        } else {
            navigate('/face-verification');
        }
    };

    // Mock data for meal counts with Veg/Non-Veg breakdown
    const hostelerOrders = {
        total: 71,
        tiffin: { veg: 7, nonVeg: 5 },
        lunch: { veg: 17, nonVeg: 12 },
        dinner: { veg: 10, nonVeg: 8 },
        snacks: { veg: 7, nonVeg: 5 }
    };

    const employeeOrders = {
        total: 91,
        tiffin: { veg: 10, nonVeg: 7 },
        lunch: { veg: 20, nonVeg: 15 },
        dinner: { veg: 12, nonVeg: 10 },
        snacks: { veg: 10, nonVeg: 7 }
    };

    const MealCard = ({ mealType, vegCount, nonVegCount, color }) => (
        <div style={{
            backgroundColor: color,
            borderRadius: '0.5rem',
            padding: '0.75rem',
            textAlign: 'center',
            flex: '1',
            minWidth: '70px'
        }}>
            <div style={{
                fontSize: '0.85rem',
                color: '#374151',
                fontWeight: '600',
                marginBottom: '0.5rem'
            }}>{mealType}</div>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem'
                }}>
                    <span style={{
                        fontSize: '0.7rem',
                        color: '#16a34a',
                        fontWeight: '600'
                    }}>●</span>
                    <span style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: '#1f2937'
                    }}>{vegCount}</span>
                </div>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem'
                }}>
                    <span style={{
                        fontSize: '0.7rem',
                        color: '#dc2626',
                        fontWeight: '600'
                    }}>●</span>
                    <span style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: '#1f2937'
                    }}>{nonVegCount}</span>
                </div>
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
                {/* Stats Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginBottom: '1rem'
                }}>
                    {/* Total Picked */}
                    <div style={{
                        backgroundColor: '#2563eb',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        color: 'white'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            marginBottom: '0.75rem'
                        }}>
                            <Package size={24} />
                            <span style={{
                                fontSize: '0.95rem',
                                fontWeight: '500'
                            }}>Total Picked</span>
                        </div>
                        <div style={{
                            fontSize: '2rem',
                            fontWeight: '700'
                        }}>{pickedOrders.length}</div>
                    </div>

                    {/* Delivered */}
                    <div style={{
                        backgroundColor: '#22c55e',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        color: 'white'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            marginBottom: '0.75rem'
                        }}>
                            <Package size={24} />
                            <span style={{
                                fontSize: '0.95rem',
                                fontWeight: '500'
                            }}>Delivered</span>
                        </div>
                        <div style={{
                            fontSize: '2rem',
                            fontWeight: '700'
                        }}>{deliveredOrders.length}</div>
                    </div>
                </div>

                {/* Hosteler Orders */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '1rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#f3e8ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.25rem'
                        }}>👥</div>
                        <div>
                            <h2 style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#111827',
                                marginBottom: '0.125rem'
                            }}>Hosteler Orders</h2>
                            <p style={{
                                fontSize: '0.85rem',
                                color: '#6b7280'
                            }}>{hostelerOrders.total} total items</p>
                        </div>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '0.75rem'
                    }}>
                        <MealCard
                            mealType="Tiffin"
                            vegCount={hostelerOrders.tiffin.veg}
                            nonVegCount={hostelerOrders.tiffin.nonVeg}
                            color="#fce7f3"
                        />
                        <MealCard
                            mealType="Lunch"
                            vegCount={hostelerOrders.lunch.veg}
                            nonVegCount={hostelerOrders.lunch.nonVeg}
                            color="#dbeafe"
                        />
                        <MealCard
                            mealType="Dinner"
                            vegCount={hostelerOrders.dinner.veg}
                            nonVegCount={hostelerOrders.dinner.nonVeg}
                            color="#fef3c7"
                        />
                        <MealCard
                            mealType="Snacks"
                            vegCount={hostelerOrders.snacks.veg}
                            nonVegCount={hostelerOrders.snacks.nonVeg}
                            color="#dcfce7"
                        />
                    </div>
                </div>

                {/* Employee Orders */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '1rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#dbeafe',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.25rem'
                        }}>💼</div>
                        <div>
                            <h2 style={{
                                fontSize: '1.1rem',
                                fontWeight: '600',
                                color: '#111827',
                                marginBottom: '0.125rem'
                            }}>Employee Orders</h2>
                            <p style={{
                                fontSize: '0.85rem',
                                color: '#6b7280'
                            }}>{employeeOrders.total} total items</p>
                        </div>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '0.75rem'
                    }}>
                        <MealCard
                            mealType="Tiffin"
                            vegCount={employeeOrders.tiffin.veg}
                            nonVegCount={employeeOrders.tiffin.nonVeg}
                            color="#fce7f3"
                        />
                        <MealCard
                            mealType="Lunch"
                            vegCount={employeeOrders.lunch.veg}
                            nonVegCount={employeeOrders.lunch.nonVeg}
                            color="#dbeafe"
                        />
                        <MealCard
                            mealType="Dinner"
                            vegCount={employeeOrders.dinner.veg}
                            nonVegCount={employeeOrders.dinner.nonVeg}
                            color="#fef3c7"
                        />
                        <MealCard
                            mealType="Snacks"
                            vegCount={employeeOrders.snacks.veg}
                            nonVegCount={employeeOrders.snacks.nonVeg}
                            color="#dcfce7"
                        />
                    </div>
                </div>
            </div>

            <BottomNav badge={pickedOrders.length} />
        </div>
    );
};

export default Dashboard;
