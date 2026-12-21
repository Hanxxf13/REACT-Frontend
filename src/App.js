import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './Component/Navbar';
import Footer from './Component/Footer';
import PopupModal from './Component/PopupModal';
import ToastBanner from './Component/ToastBanner';
import AppRoutes from './Router/Approutes';
import { loadStorage, saveStorage } from './data/catalogData';
import { VAULT_IDS } from './data/vaultCatalog';

import airpods4Img from './Asset/airpods-4.png';
import airpodsMaxSilverImg from './Asset/airpods-max-silver.png';
import airtag1Img from './Asset/airtag-1.png';
import apple20w1Img from './Asset/apple-20w-1.png';
import beatsFlexBlackImg from './Asset/beats-flex-black.png';
import belkinReal1Img from './Asset/belkin-real-1.png';
import book4PressImg from './Asset/book4-press.png';
import dellXpsMainImg from './Asset/dell-xps-main.png';
import echoPlus1Img from './Asset/echo-plus-1.png';
import homepodMiniSgImg from './Asset/homepod-mini-sg.png';
import hpSpectreCleanImg from './Asset/hp-spectre-clean.png';
import ipadMiniSgImg from './Asset/ipad-mini-sg.png';
import iphone12CaseBlackImg from './Asset/iphone12-case-black.png';
import iphone13proGraphiteImg from './Asset/iphone13pro-graphite.png';
import magsafeBat1Img from './Asset/magsafe-bat-1.png';
import matebookXMainImg from './Asset/matebook-x-main.png';
import mbp14BlackImg from './Asset/mbp14-black.png';
import mx3sGraphiteImg from './Asset/mx3s-graphite.png';
import np2DarkImg from './Asset/np2-dark.png';
import op13Off4Img from './Asset/op13-off-4.png';
import rogG161Img from './Asset/rog-g16-1.png';
import s25uPressImg from './Asset/s25u-press.png';
import samsung45wImg from './Asset/samsung-45w.png';
import tabs8p1Img from './Asset/tabs8p-1.png';
import watchS41Img from './Asset/watch-s4-1.png';
import yoga920HingeImg from './Asset/yoga-920-hinge.png';
import zenbookDuoStudioImg from './Asset/zenbook-duo-studio.png';

const ASSET_BY_ID = {
  'airpods-4': airpods4Img,
  airpods: airpods4Img,
  'airpods-max': airpodsMaxSilverImg,
  'airtag-1': airtag1Img,
  'apple-20w': apple20w1Img,
  'beats-flex': beatsFlexBlackImg,
  'belkin-3-in-1': belkinReal1Img,
  'galaxy-book4': book4PressImg,
  'dell-xps-13': dellXpsMainImg,
  'echo-plus': echoPlus1Img,
  'homepod-mini': homepodMiniSgImg,
  'hp-spectre-x360': hpSpectreCleanImg,
  'ipad-mini': ipadMiniSgImg,
  'iphone-12-case': iphone12CaseBlackImg,
  'iphone-13-pro': iphone13proGraphiteImg,
  'magsafe-battery': magsafeBat1Img,
  'matebook-x-pro': matebookXMainImg,
  'macbook-pro-14': mbp14BlackImg,
  'mx-master-3s': mx3sGraphiteImg,
  'nothing-phone-2': np2DarkImg,
  'oneplus-13': op13Off4Img,
  'rog-zephyrus-g16': rogG161Img,
  'galaxy-s25-ultra': s25uPressImg,
  'samsung-45w': samsung45wImg,
  'galaxy-tab-s8-plus': tabs8p1Img,
  'apple-watch-4': watchS41Img,
  'yoga-920': yoga920HingeImg,
  'zenbook-duo': zenbookDuoStudioImg,
};

const ASSET_BY_KEYWORD = [
  ['airpods-max', airpodsMaxSilverImg],
  ['airpods max', airpodsMaxSilverImg],
  ['airpods', airpods4Img],
  ['airtag', airtag1Img],
  ['20w', apple20w1Img],
  ['beats', beatsFlexBlackImg],
  ['belkin', belkinReal1Img],
  ['book4', book4PressImg],
  ['book 4', book4PressImg],
  ['xps', dellXpsMainImg],
  ['echo', echoPlus1Img],
  ['homepod', homepodMiniSgImg],
  ['spectre', hpSpectreCleanImg],
  ['ipad', ipadMiniSgImg],
  ['case', iphone12CaseBlackImg],
  ['13-pro', iphone13proGraphiteImg],
  ['13 pro', iphone13proGraphiteImg],
  ['magsafe', magsafeBat1Img],
  ['matebook', matebookXMainImg],
  ['macbook', mbp14BlackImg],
  ['mbp', mbp14BlackImg],
  ['mx-master', mx3sGraphiteImg],
  ['mx master', mx3sGraphiteImg],
  ['nothing', np2DarkImg],
  ['oneplus', op13Off4Img],
  ['rog', rogG161Img],
  ['zephyrus', rogG161Img],
  ['s25', s25uPressImg],
  ['45w', samsung45wImg],
  ['tab-s8', tabs8p1Img],
  ['tab s8', tabs8p1Img],
  ['watch', watchS41Img],
  ['yoga', yoga920HingeImg],
  ['zenbook', zenbookDuoStudioImg],
];

function resolveAssetImage(item) {
  if (!item) return '';
  const baseKey = item.baseId || item.id || '';
  if (ASSET_BY_ID[baseKey]) return ASSET_BY_ID[baseKey];
  if (ASSET_BY_ID[item.id]) return ASSET_BY_ID[item.id];

  const haystack = `${item.id || ''} ${item.baseId || ''} ${item.name || ''} ${item.image || ''}`.toLowerCase();
  const matched = ASSET_BY_KEYWORD.find(([keyword]) => haystack.includes(keyword));
  if (matched) return matched[1];

  return item.image;
}

const INITIAL_USERS = [
  {
    name: 'Demo User',
    email: 'demo@example.com',
    mobile: '9876543210',
    password: 'Demo@1234',
  },
];

const INITIAL_CART = [
  {
    id: 'airpods-max',
    baseId: 'airpods-max',
    name: 'AirPods Max (Silver)',
    price: '₹49,900',
    oldPrice: '₹59,900',
    image: airpodsMaxSilverImg,
    variant: 'Silver',
    qty: 1,
  },
  {
    id: 'apple-watch-4',
    baseId: 'apple-watch-4',
    name: 'Apple Watch Series 4 (Space Black)',
    price: '₹24,999',
    oldPrice: '₹40,900',
    image: watchS41Img,
    variant: '40 mm',
    qty: 1,
  },
  {
    id: 'magsafe-battery',
    baseId: 'magsafe-battery',
    name: 'MagSafe Battery Pack',
    price: '₹7,900',
    oldPrice: '₹10,900',
    image: magsafeBat1Img,
    variant: 'White',
    qty: 1,
  },
  {
    id: 'homepod-mini',
    baseId: 'homepod-mini',
    name: 'HomePod mini',
    price: '₹9,900',
    oldPrice: '₹10,900',
    image: homepodMiniSgImg,
    variant: 'Space Grey',
    qty: 1,
  },
];

const INITIAL_ORDERS = [
  {
    id: 'G-102845',
    status: 'Shipped',
    date: '16 Dec 2026',
    total: 92699,
    method: 'UPI',
    items: [
      {
        id: 'airpods-max',
        name: 'AirPods Max (Silver)',
        image: airpodsMaxSilverImg,
        qty: 1,
      },
    ],
  },
  {
    id: 'G-101220',
    status: 'Delivered',
    date: '02 Dec 2026',
    total: 10999,
    method: 'Card',
    items: [
      {
        id: 'airpods',
        name: 'Apple AirPods',
        image: airpods4Img,
        qty: 1,
      },
    ],
  },
];

const INITIAL_ADDRESSES = [
  {
    id: 'addr-default',
    label: 'Home',
    fullName: 'Demo User',
    mobile: '9876543210',
    email: 'demo@example.com',
    street: '12 Sample Street',
    city: 'Bengaluru',
    state: 'Karnataka',
    pin: '560001',
  },
];

const INITIAL_COMPARE = [
  'iphone-13-pro',
  'galaxy-s25-ultra',
  'oneplus-13',
  'nothing-phone-2',
];

function AppShell() {
  const location = useLocation();
  const toastTimerRef = useRef(null);

  const [users, setUsers] = useState(() =>
    loadStorage('g_gadgets_users', INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState(() =>
    loadStorage('g_gadgets_user', null)
  );
  const [cartItems, setCartItems] = useState(() =>
    loadStorage('g_gadgets_cart', INITIAL_CART)
  );
  const [wishlist, setWishlist] = useState(() =>
    loadStorage('g_gadgets_wishlist', [])
  );
  const [compareIds, setCompareIds] = useState(() =>
    loadStorage('g_gadgets_compare', INITIAL_COMPARE)
  );
  const [appliedCoupon, setAppliedCoupon] = useState(() =>
    loadStorage('g_gadgets_coupon', null)
  );
  const [orders, setOrders] = useState(() =>
    loadStorage('g_gadgets_orders', INITIAL_ORDERS)
  );
  const [addresses, setAddresses] = useState(() =>
    loadStorage('g_gadgets_addresses', INITIAL_ADDRESSES)
  );
  const [reviews, setReviews] = useState(() =>
    loadStorage('g_gadgets_reviews', {})
  );
  const [shippingInfo, setShippingInfo] = useState(null);
  const [lastOrderId, setLastOrderId] = useState(INITIAL_ORDERS[0].id);

  const [popup, setPopup] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => saveStorage('g_gadgets_users', users), [users]);
  useEffect(() => saveStorage('g_gadgets_user', currentUser), [currentUser]);
  useEffect(() => saveStorage('g_gadgets_cart', cartItems), [cartItems]);
  useEffect(() => saveStorage('g_gadgets_wishlist', wishlist), [wishlist]);
  useEffect(() => saveStorage('g_gadgets_compare', compareIds), [compareIds]);
  useEffect(() => saveStorage('g_gadgets_coupon', appliedCoupon), [appliedCoupon]);
  useEffect(() => saveStorage('g_gadgets_orders', orders), [orders]);
  useEffect(() => saveStorage('g_gadgets_addresses', addresses), [addresses]);
  useEffect(() => saveStorage('g_gadgets_reviews', reviews), [reviews]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showPopup = useCallback((config) => {
    setPopup(config);
  }, []);

  const showToast = useCallback((config) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(config);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product) => {
    if (!product || !product.id) return;
    const resolvedImage = resolveAssetImage(product);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, image: resolvedImage || item.image, qty: item.qty + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          baseId: product.baseId || product.id,
          name: product.name,
          price: product.price,
          oldPrice: product.oldPrice,
          image: resolvedImage,
          imageStyle: product.imageStyle,
          variant: product.meta || '',
          qty: 1,
        },
      ];
    });
    showToast({
      type: 'success',
      message: `Added ${product.name} to cart.`,
      actionLabel: 'View Cart',
      actionTo: '/cart',
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    showToast({ type: 'info', message: 'Removed item from cart.' });
  };

  const handleToggleWishlist = (productId) => {
    if (!productId) return;
    const exists = wishlist.includes(productId);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast({
      type: 'success',
      message: exists ? 'Removed from wishlist.' : 'Saved to wishlist.',
      actionLabel: 'View Wishlist',
      actionTo: '/wishlist',
    });
  };

  const handleMoveToWishlist = (baseId, cartItemId) => {
    if (baseId) {
      setWishlist((prev) => (prev.includes(baseId) ? prev : [...prev, baseId]));
    }
    setCartItems((prev) =>
      prev.filter((item) => item.id !== (cartItemId || baseId))
    );
    showToast({
      type: 'success',
      message: 'Moved item to wishlist.',
      actionLabel: 'View Wishlist',
      actionTo: '/wishlist',
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const handleToggleCompare = (productId) => {
    if (!productId) return;
    if (compareIds.includes(productId)) {
      setCompareIds((prev) => prev.filter((id) => id !== productId));
      showToast({
        type: 'info',
        message: 'Removed from compare.',
        actionLabel: 'Compare',
        actionTo: '/compare',
      });
      return;
    }
    if (compareIds.length >= 4) {
      showPopup({
        type: 'error',
        title: 'Compare Limit Reached',
        message:
          'You can compare up to 4 products at a time. Remove one on the Compare page first.',
        primaryAction: { label: 'Open Compare', to: '/compare' },
      });
      return;
    }
    setCompareIds((prev) => [...prev, productId]);
    showToast({
      type: 'success',
      message: `Added to compare (${compareIds.length + 1}/4).`,
      actionLabel: 'Compare Now',
      actionTo: '/compare',
    });
  };

  const handleLogin = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user) {
      return {
        ok: false,
        reason: 'not_found',
        message: `Invalid user: no account exists for "${cleanEmail}". Try demo@example.com or create an account.`,
      };
    }
    if (user.password !== password) {
      return {
        ok: false,
        reason: 'wrong_password',
        message:
          'Incorrect password for this account. Please check your password and try again.',
      };
    }
    const safeUser = {
      name: user.name,
      email: user.email,
      mobile: user.mobile,
    };
    setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  };

  const handleSignup = (newUser) => {
    const cleanEmail = newUser.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return {
        ok: false,
        message: `An account with "${cleanEmail}" already exists. Please sign in instead.`,
      };
    }
    const record = { ...newUser, email: cleanEmail };
    setUsers((prev) => [...prev, record]);
    const safeUser = {
      name: record.name,
      email: record.email,
      mobile: record.mobile,
    };
    setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleUpdateProfile = (updated) => {
    setUsers((prev) =>
      prev.map((u) =>
        currentUser && u.email.toLowerCase() === currentUser.email.toLowerCase()
          ? { ...u, ...updated }
          : u
      )
    );
    setCurrentUser(updated);
  };

  const handleAddAddress = (addr) => {
    setAddresses((prev) => [addr, ...prev]);
  };

  const handleRemoveAddress = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const handlePlaceOrder = ({ method, shippingInfo: info, total }) => {
    const orderId = `G-${103000 + orders.length}`;
    const newOrder = {
      id: orderId,
      status: 'Confirmed',
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      total,
      method,
      shippingInfo: info || { email: currentUser?.email || 'demo@example.com' },
      items: cartItems.map((item) => ({
        id: item.baseId || item.id,
        name: item.name,
        image: resolveAssetImage(item),
        qty: item.qty,
      })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setLastOrderId(orderId);
    setCartItems([]);
    setAppliedCoupon(null);
    return newOrder;
  };

  const handleAddReview = (productId, review) => {
    if (!productId) return;
    setReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] || [])],
    }));
  };

  const cleanPath = location.pathname.replace(/^\//, '').replace(/\.html$/i, '');
  const isVaultPage =
    cleanPath === 'L-A' ||
    (cleanPath.startsWith('product-') &&
      VAULT_IDS.has(cleanPath.replace(/^product-/, '')));

  return (
    <div className="App">
      {!isVaultPage && (
        <Navbar
          cartCount={cartCount}
          wishlistCount={wishlist.length}
          compareCount={compareIds.length}
          currentUser={currentUser}
        />
      )}
      <AppRoutes
        users={users}
        currentUser={currentUser}
        cartCount={cartCount}
        cartItems={cartItems}
        wishlist={wishlist}
        compareIds={compareIds}
        appliedCoupon={appliedCoupon}
        orders={orders}
        addresses={addresses}
        reviews={reviews}
        shippingInfo={shippingInfo}
        lastOrderId={lastOrderId}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onRemoveFromCart={handleRemoveFromCart}
        onToggleWishlist={handleToggleWishlist}
        onMoveToWishlist={handleMoveToWishlist}
        onClearCart={handleClearCart}
        onApplyCoupon={setAppliedCoupon}
        onRemoveCoupon={() => setAppliedCoupon(null)}
        onToggleCompare={handleToggleCompare}
        onLogin={handleLogin}
        onSignup={handleSignup}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
        onAddAddress={handleAddAddress}
        onRemoveAddress={handleRemoveAddress}
        onSaveShipping={setShippingInfo}
        onPlaceOrder={handlePlaceOrder}
        onAddReview={handleAddReview}
        showPopup={showPopup}
        showToast={showToast}
      />
      {!isVaultPage && <Footer />}
      <PopupModal modal={popup} onClose={() => setPopup(null)} />
      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
