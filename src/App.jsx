import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { UserProvider } from './context/UserContext';
import Login from './pages/Login';
import VerifyOTP from './pages/VerifyOTP';
import CreateAccount from './pages/CreateAccount';
import Offline from './pages/Offline';
import FaceVerification from './pages/FaceVerification';
import SelectArea from './pages/SelectArea';
import AreaOrders from './pages/AreaOrders';
import RestaurantPickup from './pages/RestaurantPickup';
import Dashboard from './pages/Dashboard';
import LiveOrders from './pages/LiveOrders';
import Slots from './pages/Slots';
import Earnings from './pages/Earnings';
import PastOrders from './pages/PastOrders';
import Profile from './pages/Profile';
import PersonalInfo from './pages/PersonalInfo';
import Settings from './pages/Settings';
import Insurance from './pages/Insurance';
import Documents from './pages/Documents';
import TermsConditions from './pages/TermsConditions';
import CashDeposit from './pages/CashDeposit';
import ReferEarn from './pages/ReferEarn';
import Gurukul from './pages/Gurukul';
import PaymentTransactions from './pages/PaymentTransactions';
import ShadowfaxKit from './pages/ShadowfaxKit';
import HelpSupport from './pages/HelpSupport';

function App() {
  return (
    <UserProvider>
      <OrderProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/face-verification" element={<FaceVerification />} />
            <Route path="/select-area" element={<SelectArea />} />
            <Route path="/area-orders/:areaName" element={<AreaOrders />} />
            <Route path="/restaurant-pickup" element={<RestaurantPickup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/live-orders" element={<LiveOrders />} />
            <Route path="/slots" element={<Slots />} />
            <Route path="/earnings" element={<Earnings />} />
            <Route path="/past-orders" element={<PastOrders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/personal-info" element={<PersonalInfo />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/cash-deposit" element={<CashDeposit />} />
            <Route path="/refer-earn" element={<ReferEarn />} />
            <Route path="/gurukul" element={<Gurukul />} />
            <Route path="/payment-transactions" element={<PaymentTransactions />} />
            <Route path="/shadowfax-kit" element={<ShadowfaxKit />} />
            <Route path="/help-support" element={<HelpSupport />} />
            <Route path="/offline" element={<Offline />} />
          </Routes>
        </Router>
      </OrderProvider>
    </UserProvider>
  );
}

export default App;
