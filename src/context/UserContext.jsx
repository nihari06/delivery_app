import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [userData, setUserData] = useState({
        name: '',
        phone: '',
        email: '',
        partnerId: 'DB1763883062008',
        group: 'RIDER',
        joinedDate: 'June 2023'
    });

    const updateUserData = (data) => {
        setUserData(prev => ({ ...prev, ...data }));
    };

    return (
        <UserContext.Provider value={{ userData, updateUserData }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within UserProvider');
    }
    return context;
};
