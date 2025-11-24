import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, ExternalLink } from 'lucide-react';
import { useOrders } from '../context/OrderContext';

const RestaurantPickup = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { addPickedOrders } = useOrders();
    const selectedOrders = location.state?.selectedOrders || [];

    // Count orders by customer type, meal type, and veg/non-veg
    const countByTypeDetailed = (customerType) => {
        const counts = {
            Tiffin: { veg: 0, nonVeg: 0 },
            Lunch: { veg: 0, nonVeg: 0 },
            Dinner: { veg: 0, nonVeg: 0 },
            Snacks: { veg: 0, nonVeg: 0 }
        };
        selectedOrders
            .filter(order => order.customerType === customerType)
            .forEach(order => {
                const qty = order.quantity || 1;

                // For hostel members with Lunch, count both Tiffin and Lunch
                if (customerType === 'Hosteler' && order.mealType === 'Lunch') {
                    if (order.isVeg) {
                        counts.Tiffin.veg += qty;
                        counts.Lunch.veg += qty;
                    } else {
                        counts.Tiffin.nonVeg += qty;
                        counts.Lunch.nonVeg += qty;
                    }
                } else {
                    // Regular counting for other cases
                    if (order.isVeg) {
                        counts[order.mealType].veg += qty;
                    } else {
                        counts[order.mealType].nonVeg += qty;
                    }
                }
            });
        return counts;
    };

    const hostelerCounts = countByTypeDetailed('Hosteler');
    const employeeCounts = countByTypeDetailed('Employee');

    const hasHostelerOrders = Object.values(hostelerCounts).some(meal => meal.veg > 0 || meal.nonVeg > 0);
    const hasEmployeeOrders = Object.values(employeeCounts).some(meal => meal.veg > 0 || meal.nonVeg > 0);

    const handleOpenMaps = () => {
        const address = encodeURIComponent('Tasty Kitchen, 123 Main Road, Madhapur, Hyderabad');
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${address}`;
        window.open(mapsUrl, '_blank');
    };

    const handlePickAll = () => {
        addPickedOrders(selectedOrders);
        navigate('/live-orders');
    };

    const getMealTypeColor = (mealType) => {
        switch (mealType) {
            case 'Tiffin': return { bg: '#fef3e2', text: '#d97706' };
            case 'Lunch': return { bg: '#dbeafe', text: '#2563eb' };
            case 'Dinner': return { bg: '#f3e8ff', text: '#7c3aed' };
            case 'Snacks': return { bg: '#dcfce7', text: '#16a34a' };
            default: return { bg: '#f3f4f6', text: '#6b7280' };
        }
    };

    const MealTypeCard = ({ mealType, vegCount, nonVegCount }) => {
        const colors = getMealTypeColor(mealType);
        const totalCount = vegCount + nonVegCount;

        return (
            <div style={{
                backgroundColor: colors.bg,
                borderRadius: '0.5rem',
                padding: '0.75rem',
                textAlign: 'center',
                flex: '1',
                minWidth: '70px'
            }}>
                <div style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: colors.text,
                    marginBottom: '0.25rem'
                }}>{totalCount}</div>
                <div style={{
                    fontSize: '0.75rem',
                    color: '#6b7280',
                    fontWeight: '500',
                    marginBottom: '0.5rem'
                }}>{mealType}</div>
                {vegCount > 0 && (
                    <div style={{
                        fontSize: '0.7rem',
                        color: '#16a34a',
                        fontWeight: '600',
                        marginBottom: '0.25rem'
                    }}>Veg: {vegCount}</div>
                )}
                {nonVegCount > 0 && (
                    <div style={{
                        fontSize: '0.7rem',
                        color: '#dc2626',
                        fontWeight: '600'
                    }}>Non-Veg: {nonVegCount}</div>
                )}
            </div>
        );
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            paddingBottom: '2rem'
        }}>
            {/* Restaurant Header */}
            <div style={{
                backgroundColor: '#2563eb',
                padding: '1.5rem',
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
                        backgroundColor: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem'
                    }}>🏪</div>
                    <div>
                        <h1 style={{
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            marginBottom: '0.25rem'
                        }}>Tasty Kitchen</h1>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.85rem'
                        }}>
                            <MapPin size={14} />
                            <span>123 Main Road, Madhapur</span>
                        </div>
                    </div>
                </div>
                <button
                    onClick={handleOpenMaps}
                    style={{
                        backgroundColor: 'white',
                        color: '#2563eb',
                        border: 'none',
                        padding: '0.625rem 1.25rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <ExternalLink size={16} />
                    Open in Maps
                </button>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Hosteler Orders */}
                {hasHostelerOrders && (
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
                            <h2 style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#111827'
                            }}>Hosteler Orders</h2>
                        </div>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '0.75rem'
                        }}>
                            <MealTypeCard mealType="Tiffin" vegCount={hostelerCounts.Tiffin.veg} nonVegCount={hostelerCounts.Tiffin.nonVeg} />
                            <MealTypeCard mealType="Lunch" vegCount={hostelerCounts.Lunch.veg} nonVegCount={hostelerCounts.Lunch.nonVeg} />
                            <MealTypeCard mealType="Dinner" vegCount={hostelerCounts.Dinner.veg} nonVegCount={hostelerCounts.Dinner.nonVeg} />
                            <MealTypeCard mealType="Snacks" vegCount={hostelerCounts.Snacks.veg} nonVegCount={hostelerCounts.Snacks.nonVeg} />
                        </div>
                    </div>
                )}

                {/* Employee Orders */}
                {hasEmployeeOrders && (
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
                                backgroundColor: '#dbeafe',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.25rem'
                            }}>💼</div>
                            <h2 style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#111827'
                            }}>Employee Orders</h2>
                        </div>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '0.75rem'
                        }}>
                            <MealTypeCard mealType="Tiffin" vegCount={employeeCounts.Tiffin.veg} nonVegCount={employeeCounts.Tiffin.nonVeg} />
                            <MealTypeCard mealType="Lunch" vegCount={employeeCounts.Lunch.veg} nonVegCount={employeeCounts.Lunch.nonVeg} />
                            <MealTypeCard mealType="Dinner" vegCount={employeeCounts.Dinner.veg} nonVegCount={employeeCounts.Dinner.nonVeg} />
                            <MealTypeCard mealType="Snacks" vegCount={employeeCounts.Snacks.veg} nonVegCount={employeeCounts.Snacks.nonVeg} />
                        </div>
                    </div>
                )}

                {/* Pick Items */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '1rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Pick Items</h2>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                    }}>
                        {selectedOrders.map((order, index) => (
                            <div
                                key={index}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.75rem',
                                    backgroundColor: '#f9fafb',
                                    borderRadius: '0.5rem'
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    flex: 1
                                }}>
                                    <input
                                        type="checkbox"
                                        checked={true}
                                        readOnly
                                        style={{
                                            width: '18px',
                                            height: '18px',
                                            cursor: 'pointer'
                                        }}
                                    />
                                    <div>
                                        <div style={{
                                            fontSize: '0.95rem',
                                            fontWeight: '600',
                                            color: '#111827',
                                            marginBottom: '0.5rem'
                                        }}>{order.customerName}</div>
                                        <div style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.5rem',
                                            alignItems: 'flex-start'
                                        }}>
                                            {/* Show Tiffin badge first for hostel members with Lunch */}
                                            {order.customerType === 'Hosteler' && order.mealType === 'Lunch' && (
                                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                    <span style={{
                                                        fontSize: '0.75rem',
                                                        backgroundColor: getMealTypeColor('Tiffin').bg,
                                                        color: getMealTypeColor('Tiffin').text,
                                                        padding: '0.25rem 0.625rem',
                                                        borderRadius: '0.25rem',
                                                        fontWeight: '600'
                                                    }}>
                                                        Tiffin
                                                    </span>
                                                    <span style={{
                                                        fontSize: '0.75rem',
                                                        backgroundColor: order.isVeg ? '#dcfce7' : '#fee2e2',
                                                        color: order.isVeg ? '#16a34a' : '#dc2626',
                                                        padding: '0.25rem 0.625rem',
                                                        borderRadius: '0.25rem',
                                                        fontWeight: '600'
                                                    }}>
                                                        {order.isVeg ? 'Veg' : 'Non-Veg'}
                                                    </span>
                                                </div>
                                            )}
                                            {/* Show main meal type badge */}
                                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    backgroundColor: getMealTypeColor(order.mealType).bg,
                                                    color: getMealTypeColor(order.mealType).text,
                                                    padding: '0.25rem 0.625rem',
                                                    borderRadius: '0.25rem',
                                                    fontWeight: '600'
                                                }}>
                                                    {order.mealType}
                                                </span>
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    backgroundColor: order.isVeg ? '#dcfce7' : '#fee2e2',
                                                    color: order.isVeg ? '#16a34a' : '#dc2626',
                                                    padding: '0.25rem 0.625rem',
                                                    borderRadius: '0.25rem',
                                                    fontWeight: '600'
                                                }}>
                                                    {order.isVeg ? 'Veg' : 'Non-Veg'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    backgroundColor: order.customerType === 'Hosteler' ? '#f3e8ff' : '#dbeafe',
                                    color: order.customerType === 'Hosteler' ? '#7c3aed' : '#2563eb',
                                    padding: '0.375rem 0.75rem',
                                    borderRadius: '0.375rem',
                                    fontWeight: '600'
                                }}>
                                    {order.customerType}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pick All Button */}
                <button
                    onClick={handlePickAll}
                    style={{
                        width: '100%',
                        backgroundColor: '#22c55e',
                        color: 'white',
                        padding: '1rem',
                        borderRadius: '0.75rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                >
                    Pick All Items ({selectedOrders.length}/{selectedOrders.length})
                </button>
            </div>
        </div>
    );
};

export default RestaurantPickup;
