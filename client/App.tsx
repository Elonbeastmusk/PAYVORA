import "./global.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DeviceFrame } from "@/components/layout";
import { AppProvider } from "@/context/AppContext";
import { NoConnection, Splash } from "@/pages/Splash";
import Onboarding from "@/pages/Onboarding";
import { SignIn, SignUp, Verify } from "@/pages/Auth";
import Home from "@/pages/Home";
import Wallet from "@/pages/Wallet";
import TransactionDetail from "@/pages/TransactionDetail";
import { Receive, Send, TopUp, Withdraw } from "@/pages/Money";
import Trade from "@/pages/Trade";
import GiftCards from "@/pages/GiftCards";
import Notifications from "@/pages/Notifications";
import Profile from "@/pages/Profile";

const App = () => (
  <AppProvider>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <DeviceFrame>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/offline" element={<NoConnection />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/home" element={<Home />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/wallet/transaction/:id" element={<TransactionDetail />} />
          <Route path="/send" element={<Send />} />
          <Route path="/receive" element={<Receive />} />
          <Route path="/top-up" element={<TopUp />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/trade" element={<Trade />} />
          <Route path="/cards" element={<GiftCards />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DeviceFrame>
    </BrowserRouter>
  </AppProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
