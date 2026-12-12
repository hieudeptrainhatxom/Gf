import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SupportChatbot } from './components/SupportChatbot';
import { ToastStack } from './components/ToastStack';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OpenOnPhoneModal } from './components/OpenOnPhoneModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrdersPage } from './pages/OrdersPage';
import { AuthPage } from './pages/AuthPage';
import { AccountPage } from './pages/AccountPage';
import { SupplierPage } from './pages/SupplierPage';
import { SupportPage } from './pages/SupportPage';

const AppShell: React.FC = () => {
  const { page } = useStore();
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'catalog':
        return <CatalogPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage />;
      case 'orders':
        return <OrdersPage />;
      case 'auth':
        return <AuthPage />;
      case 'account':
        return <AccountPage />;
      case 'supplier':
        return <SupplierPage />;
      case 'support':
        return <SupportPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F7] text-[#132219]">
      <Header onOpenQrModal={() => setQrModalOpen(true)} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onOpenQrModal={() => setQrModalOpen(true)} />
      <MobileBottomNav />
      <CartDrawer />
      <SupportChatbot />
      <OfflineIndicator />
      <OpenOnPhoneModal open={qrModalOpen} onClose={() => setQrModalOpen(false)} />
      <ToastStack />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
