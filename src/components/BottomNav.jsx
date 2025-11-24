import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Calendar, IndianRupee, History } from 'lucide-react';

const BottomNav = ({ badge = 0 }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const tabs = [
        { name: 'Dashboard', path: '/dashboard', icon: Home },
        { name: 'Live Orders', path: '/live-orders', icon: ShoppingBag, badge: true },
        { name: 'Slots', path: '/slots', icon: Calendar },
        { name: 'Earnings', path: '/earnings', icon: IndianRupee },
        { name: 'Past Orders', path: '/past-orders', icon: History }
    ];

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'white',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-around',
            padding: '0.5rem 0',
            zIndex: 1000
        }}>
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = location.pathname === tab.path;

                return (
                    <button
                        key={tab.path}
                        onClick={() => navigate(tab.path)}
                        style={{
                            background: 'none',
                            border: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.25rem',
                            cursor: 'pointer',
                            position: 'relative',
                            padding: '0.25rem 0.5rem',
                            color: isActive ? '#2563eb' : '#6b7280',
                            flex: 1
                        }}
                    >
                        <div style={{ position: 'relative' }}>
                            <Icon size={20} />
                            {tab.badge && badge > 0 && (
                                <div style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    backgroundColor: '#ef4444',
                                    color: 'white',
                                    borderRadius: '9999px',
                                    width: '18px',
                                    height: '18px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.7rem',
                                    fontWeight: '600'
                                }}>
                                    {badge}
                                </div>
                            )}
                        </div>
                        <span style={{
                            fontSize: '0.7rem',
                            fontWeight: isActive ? '600' : '400'
                        }}>
                            {tab.name}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default BottomNav;
