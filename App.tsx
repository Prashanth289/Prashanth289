import React, { useState, useCallback } from 'react';
import type { AppScreen, Plant, CartItem, Modal, AuthPage, View } from './types';
import { featuredProducts, seeds, seedlings, machinery, cultivationArticles, activeOrder } from './data/mockData';

// Import all screens
import OnboardingScreen from './views/OnboardingScreen';
import AuthScreen from './views/AuthScreen';
import HomeScreen from './views/HomeScreen';
import ServicesScreen from './views/ServicesScreen';
import CartScreen from './views/CartScreen';
import ProfileScreen from './views/ProfileScreen';
import BottomNav from './components/BottomNav';
import ProductListScreen from './views/ProductListScreen';
import ProductDetailScreen from './views/ProductDetailScreen';
import SuccessModal from './components/SuccessModal';
import MachineryDetailScreen from './views/MachineryDetailScreen';
import HireWorkerScreen from './views/HireWorkerScreen';
import CultivationListScreen from './views/CultivationListScreen';
import CultivationDetailScreen from './views/CultivationDetailScreen';
import PaymentScreen from './views/PaymentScreen';
import TrackOrderScreen from './views/TrackOrderScreen';
import SideMenu from './components/SideMenu';

const allProductsData = [
  ...featuredProducts,
  ...seeds,
  ...seedlings,
  ...machinery
].reduce<Plant[]>((acc, current) => {
  if (!acc.some(item => item.id === current.id)) {
    acc.push(current);
  }
  return acc;
}, []);


const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>({ name: 'onboarding' });
  const [history, setHistory] = useState<AppScreen[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modal, setModal] = useState<Modal>('none');
  const [allProducts, setAllProducts] = useState<Plant[]>(allProductsData);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigateTo = useCallback((newScreen: AppScreen) => {
    setHistory(prev => [...prev, screen]);
    setScreen(newScreen);
  }, [screen]);
  
  const goBack = useCallback(() => {
    if (history.length > 0) {
      const previousScreen = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      setScreen(previousScreen);
    }
  }, [history]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setHistory([]);
    setScreen({ name: 'main', view: 'home' });
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCart([]);
    setHistory([]);
    setScreen({ name: 'auth', page: 'login' });
  };

  const handleSignup = () => {
    navigateTo({ name: 'auth', page: 'details' });
  };

  const handleDetailsSaved = () => {
    setModal('accountCreated');
  };

  const handlePasswordReset = () => {
    setModal('resetSuccess');
  }
  
  const handleModalClose = () => {
    const lastModal = modal;
    setModal('none');
    if (lastModal === 'accountCreated' || lastModal === 'resetSuccess') {
      handleLogin();
    }
    if (lastModal === 'orderSuccess') {
        setHistory([]);
        setScreen({ name: 'main', view: 'home' });
    }
  };

  const handleToggleBookmark = useCallback((plantId: number) => {
    setAllProducts(prev => prev.map(p => p.id === plantId ? { ...p, isBookmarked: !p.isBookmarked } : p));
  }, []);
  
  const handleAddToCart = useCallback((plant: Plant, quantity: number) => {
      setCart(prevCart => {
          const existingItem = prevCart.find(item => item.plant.id === plant.id);
          if (existingItem) {
              return prevCart.map(item => item.plant.id === plant.id ? { ...item, quantity: item.quantity + quantity } : item);
          }
          return [...prevCart, { plant, quantity }];
      });
  }, []);

  const handleUpdateCartQuantity = useCallback((plantId: number, newQuantity: number) => {
    setCart(prevCart => newQuantity <= 0 
      ? prevCart.filter(item => item.plant.id !== plantId) 
      : prevCart.map(item => item.plant.id === plantId ? { ...item, quantity: newQuantity } : item)
    );
  }, []);

  const handleRemoveFromCart = useCallback((plantId: number) => {
      setCart(prevCart => prevCart.filter(item => item.plant.id !== plantId));
  }, []);

  const handlePaymentSuccess = () => {
    setModal('orderSuccess');
    setCart([]);
  };

  const openService = (serviceId: string) => {
    switch (serviceId) {
        case 'seeds':
            navigateTo({ name: 'productList', category: 'Seeds' });
            break;
        case 'seedlings':
            navigateTo({ name: 'productList', category: 'Seedlings' });
            break;
        case 'machinery':
            navigateTo({ name: 'productList', category: 'Machinery' });
            break;
        case 'hire-worker':
            navigateTo({ name: 'hireWorker' });
            break;
        case 'cultivation':
            navigateTo({ name: 'cultivationList' });
            break;
        default:
            // Navigate to a generic service page or show an alert
            break;
    }
  };

  const renderContent = () => {
    switch (screen.name) {
      case 'onboarding':
        return <OnboardingScreen onGetStarted={() => navigateTo({ name: 'auth', page: 'login' })} />;
      
      case 'auth':
        return <AuthScreen 
            page={screen.page}
            setPage={(page: AuthPage) => navigateTo({ name: 'auth', page })}
            onBack={goBack}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onDetailsSaved={handleDetailsSaved}
            onPasswordReset={handlePasswordReset}
        />;

      case 'productList':
        const categoryMap: { [key: string]: string } = {
          'Seeds': 'seeds',
          'Seedlings': 'seedlings',
          'Machinery': 'machinery',
        };
        const currentCategoryKey = categoryMap[screen.category];
        const categoryProducts = allProducts.filter(p => p.category === currentCategoryKey);

        return <ProductListScreen 
          category={screen.category} 
          products={categoryProducts} 
          onBack={goBack}
          onProductClick={(plant) => navigateTo(plant.category === 'machinery' 
            ? { name: 'machineryDetail', plant }
            : { name: 'productDetail', plant }
          )}
          onToggleBookmark={handleToggleBookmark}
          onAddToCart={(plant) => handleAddToCart(plant, 1)}
        />

      case 'productDetail':
        return <ProductDetailScreen 
          plant={allProducts.find(p => p.id === screen.plant.id) || screen.plant}
          onBack={goBack}
          onToggleBookmark={() => handleToggleBookmark(screen.plant.id)}
          onAddToCart={handleAddToCart}
        />;
      
      case 'machineryDetail':
        return <MachineryDetailScreen
          plant={allProducts.find(p => p.id === screen.plant.id) || screen.plant}
          onBack={goBack}
          onToggleBookmark={() => handleToggleBookmark(screen.plant.id)}
          onAddToCart={() => handleAddToCart(screen.plant, 1)}
        />;
      
      case 'hireWorker':
        return <HireWorkerScreen onBack={goBack} />;

      case 'cultivationList':
        return <CultivationListScreen 
            onBack={goBack}
            onArticleClick={(article) => navigateTo({ name: 'cultivationDetail', article })}
        />;

      case 'cultivationDetail':
        return <CultivationDetailScreen 
            article={screen.article}
            onBack={goBack}
        />;
      
      case 'payment':
        return <PaymentScreen 
            onBack={goBack}
            onPlaceOrder={handlePaymentSuccess}
        />
      
      case 'trackOrder':
        return <TrackOrderScreen 
            order={screen.order}
            onBack={goBack}
        />
      
      case 'main':
        const { view } = screen;
        switch (view) {
          case 'home':
            const featured = allProducts.filter(p => featuredProducts.some(fp => fp.id === p.id));
            return <HomeScreen 
              plants={featured} 
              onProductClick={(plant) => navigateTo({ name: 'productDetail', plant })}
              onToggleBookmark={handleToggleBookmark}
              onAddToCart={(plant) => handleAddToCart(plant, 1)}
              onMenuClick={() => setIsMenuOpen(true)}
            />;
          case 'service':
            return <ServicesScreen onServiceClick={openService} onMenuClick={() => setIsMenuOpen(true)} />;
          case 'cart':
            return <CartScreen 
                cart={cart}
                onUpdateQuantity={handleUpdateCartQuantity}
                onRemoveItem={handleRemoveFromCart}
                onCheckout={() => navigateTo({ name: 'payment' })}
                onMenuClick={() => setIsMenuOpen(true)}
            />;
          case 'profile':
            return <ProfileScreen 
                onTrackOrder={() => navigateTo({ name: 'trackOrder', order: activeOrder })} 
                onMenuClick={() => setIsMenuOpen(true)}
                onLogout={handleLogout}
            />;
        }
    }
  };

  const showBottomNav = screen.name === 'main';

  return (
    <div className="bg-white min-h-screen max-w-md mx-auto relative pb-24">
       <SideMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)}
        onNavigate={(view: View) => {
          navigateTo({ name: 'main', view });
          setIsMenuOpen(false);
        }}
      />
      <main>{renderContent()}</main>
      {showBottomNav && screen.name === 'main' && (
        <BottomNav 
          activeView={screen.view} 
          setActiveView={(view: View) => navigateTo({ name: 'main', view })} 
        />
      )}
      
      {modal === 'accountCreated' && (
        <SuccessModal 
          title="Successfull"
          message="Your account is successfully created."
          buttonText="Go to home"
          onClose={handleModalClose}
        />
      )}

      {modal === 'resetSuccess' && (
        <SuccessModal 
          title="Reset Successful"
          message="Your password is successfully reset."
          buttonText="Back to home"
          onClose={handleModalClose}
        />
      )}

      {modal === 'orderSuccess' && (
        <SuccessModal 
          title="Order Successful"
          message="Your order has been received and is being processed."
          buttonText="Track order"
          secondaryButtonText="Back to home"
          onClose={handleModalClose}
          onSecondaryAction={handleModalClose}
          onPrimaryAction={() => {
            setModal('none');
            navigateTo({ name: 'trackOrder', order: activeOrder });
          }}
        />
      )}

    </div>
  );
};

export default App;