import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Homepage from '../Pages/Homepage';
import Shoppage from '../Pages/Shoppage';
import CollectionsPage from '../Pages/CollectionsPage';
import AboutPage from '../Pages/Aboutpage';
import DealsPage from '../Pages/DealsPage';
import CategoryPage from '../Pages/CategoryPage';
import CartPage from '../Pages/CartPage';
import WishlistPage from '../Pages/WishlistPage';
import SearchPage from '../Pages/SearchPage';
import VaultPage from '../Pages/VaultPage';
import VaultProductPage from '../Pages/VaultProductPage';
import HtmlPage from '../Pages/HtmlPage';
import NotFoundPage from '../Pages/NotFoundPage';
import ComparePage from '../Pages/ComparePage';
import { VAULT_CATALOG, VAULT_IDS } from '../data/vaultCatalog';
import {
  LoginPage,
  SignupPage,
  ForgotPasswordPage,
} from '../Pages/AuthPages';
import {
  AccountPage,
  ProfilePage,
  OrdersPage,
  AddressesPage,
} from '../Pages/AccountPages';
import {
  CheckoutPage,
  PaymentPage,
  OrderSuccessPage,
  TrackOrderPage,
} from '../Pages/CheckoutFlowPages';
import { ContactPage, GiftCardsPage } from '../Pages/ContactAndGiftPages';
import htmlPagesData from '../data/htmlPagesData.json';

const CATEGORY_SLUGS = [
  'phones',
  'laptops',
  'tablets',
  'audio',
  'wearables',
  'accessories',
];

const NATIVE_OVERRIDDEN_SLUGS = new Set([
  'login',
  'signup',
  'forgot-password',
  'account',
  'profile',
  'orders',
  'addresses',
  'checkout',
  'payment',
  'order-success',
  'track-order',
  'compare',
  'contact',
  'gift-cards',
]);

function AppRoutes({
  users,
  currentUser,
  cartCount,
  cartItems,
  wishlist,
  compareIds,
  appliedCoupon,
  orders,
  addresses,
  reviews,
  shippingInfo,
  lastOrderId,
  onAddToCart,
  onUpdateQty,
  onRemoveFromCart,
  onToggleWishlist,
  onMoveToWishlist,
  onClearCart,
  onApplyCoupon,
  onRemoveCoupon,
  onToggleCompare,
  onLogin,
  onSignup,
  onLogout,
  onUpdateProfile,
  onAddAddress,
  onRemoveAddress,
  onSaveShipping,
  onPlaceOrder,
  onAddReview,
  showPopup,
  showToast,
}) {
  const sharedProps = {
    wishlist,
    compareIds,
    onAddToCart,
    onToggleWishlist,
    onToggleCompare,
    showPopup,
    showToast,
  };

  const remainingHtmlSlugs = Object.keys(htmlPagesData).filter(
    (slug) =>
      !NATIVE_OVERRIDDEN_SLUGS.has(slug) &&
      !(slug.startsWith('product-') && VAULT_IDS.has(slug.replace(/^product-/, '')))
  );

  return (
    <Routes>
      {/* Core Store Pages */}
      <Route path="/" element={<Homepage {...sharedProps} />} />
      <Route path="/index.html" element={<Homepage {...sharedProps} />} />
      <Route path="/shop" element={<Shoppage {...sharedProps} />} />
      <Route path="/shop.html" element={<Shoppage {...sharedProps} />} />
      <Route path="/collections" element={<CollectionsPage />} />
      <Route path="/categories" element={<CollectionsPage />} />
      <Route path="/categories.html" element={<CollectionsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/about.html" element={<AboutPage />} />
      <Route path="/deals" element={<DealsPage {...sharedProps} />} />
      <Route path="/deals.html" element={<DealsPage {...sharedProps} />} />

      {/* Category Pages */}
      {CATEGORY_SLUGS.map((cat) => (
        <React.Fragment key={cat}>
          <Route
            path={`/${cat}`}
            element={<CategoryPage categoryId={cat} {...sharedProps} />}
          />
          <Route
            path={`/${cat}.html`}
            element={<CategoryPage categoryId={cat} {...sharedProps} />}
          />
        </React.Fragment>
      ))}

      {/* Cart, Wishlist, Search, Compare & Vault */}
      <Route
        path="/cart"
        element={
          <CartPage
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={onApplyCoupon}
            onRemoveCoupon={onRemoveCoupon}
            onUpdateQty={onUpdateQty}
            onRemoveFromCart={onRemoveFromCart}
            onMoveToWishlist={onMoveToWishlist}
            onClearCart={onClearCart}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/cart.html"
        element={
          <CartPage
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={onApplyCoupon}
            onRemoveCoupon={onRemoveCoupon}
            onUpdateQty={onUpdateQty}
            onRemoveFromCart={onRemoveFromCart}
            onMoveToWishlist={onMoveToWishlist}
            onClearCart={onClearCart}
            showPopup={showPopup}
          />
        }
      />
      <Route path="/wishlist" element={<WishlistPage {...sharedProps} />} />
      <Route path="/wishlist.html" element={<WishlistPage {...sharedProps} />} />
      <Route path="/search" element={<SearchPage {...sharedProps} />} />
      <Route path="/search.html" element={<SearchPage {...sharedProps} />} />
      <Route path="/compare" element={<ComparePage {...sharedProps} />} />
      <Route path="/compare.html" element={<ComparePage {...sharedProps} />} />
      <Route
        path="/L-A"
        element={
          <VaultPage
            cartCount={cartCount}
            wishlist={wishlist}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        }
      />
      <Route
        path="/L-A.html"
        element={
          <VaultPage
            cartCount={cartCount}
            wishlist={wishlist}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        }
      />

      {/* All 12 G L-A ACRNM-Style Product Showcase Pages */}
      {VAULT_CATALOG.map((vaultItem) => (
        <React.Fragment key={vaultItem.id}>
          <Route
            path={`/product-${vaultItem.id}`}
            element={
              <VaultProductPage
                productId={vaultItem.id}
                cartCount={cartCount}
                wishlist={wishlist}
                compareIds={compareIds}
                reviews={reviews}
                currentUser={currentUser}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
                onAddReview={onAddReview}
                showPopup={showPopup}
              />
            }
          />
          <Route
            path={`/product-${vaultItem.id}.html`}
            element={
              <VaultProductPage
                productId={vaultItem.id}
                cartCount={cartCount}
                wishlist={wishlist}
                compareIds={compareIds}
                reviews={reviews}
                currentUser={currentUser}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
                onAddReview={onAddReview}
                showPopup={showPopup}
              />
            }
          />
        </React.Fragment>
      ))}

      {/* Auth Pages */}
      <Route
        path="/login"
        element={
          <LoginPage
            currentUser={currentUser}
            onLogin={onLogin}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/login.html"
        element={
          <LoginPage
            currentUser={currentUser}
            onLogin={onLogin}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/signup"
        element={<SignupPage onSignup={onSignup} showPopup={showPopup} />}
      />
      <Route
        path="/signup.html"
        element={<SignupPage onSignup={onSignup} showPopup={showPopup} />}
      />
      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage users={users} showPopup={showPopup} />}
      />
      <Route
        path="/forgot-password.html"
        element={<ForgotPasswordPage users={users} showPopup={showPopup} />}
      />

      {/* Account Pages */}
      <Route
        path="/account"
        element={
          <AccountPage
            currentUser={currentUser}
            orders={orders}
            wishlist={wishlist}
            addresses={addresses}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/account.html"
        element={
          <AccountPage
            currentUser={currentUser}
            orders={orders}
            wishlist={wishlist}
            addresses={addresses}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/profile"
        element={
          <ProfilePage
            currentUser={currentUser}
            onUpdateProfile={onUpdateProfile}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/profile.html"
        element={
          <ProfilePage
            currentUser={currentUser}
            onUpdateProfile={onUpdateProfile}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/orders"
        element={
          <OrdersPage
            currentUser={currentUser}
            orders={orders}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/orders.html"
        element={
          <OrdersPage
            currentUser={currentUser}
            orders={orders}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/addresses"
        element={
          <AddressesPage
            currentUser={currentUser}
            addresses={addresses}
            onAddAddress={onAddAddress}
            onRemoveAddress={onRemoveAddress}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/addresses.html"
        element={
          <AddressesPage
            currentUser={currentUser}
            addresses={addresses}
            onAddAddress={onAddAddress}
            onRemoveAddress={onRemoveAddress}
            onLogout={onLogout}
            showPopup={showPopup}
          />
        }
      />

      {/* Checkout, Payment, Order Success & Track Order */}
      <Route
        path="/checkout"
        element={
          <CheckoutPage
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            addresses={addresses}
            currentUser={currentUser}
            shippingInfo={shippingInfo}
            onSaveShipping={onSaveShipping}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/checkout.html"
        element={
          <CheckoutPage
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            addresses={addresses}
            currentUser={currentUser}
            shippingInfo={shippingInfo}
            onSaveShipping={onSaveShipping}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/payment"
        element={
          <PaymentPage
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            shippingInfo={shippingInfo}
            onPlaceOrder={onPlaceOrder}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/payment.html"
        element={
          <PaymentPage
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            shippingInfo={shippingInfo}
            onPlaceOrder={onPlaceOrder}
            showPopup={showPopup}
          />
        }
      />
      <Route
        path="/order-success"
        element={<OrderSuccessPage orders={orders} lastOrderId={lastOrderId} />}
      />
      <Route
        path="/order-success.html"
        element={<OrderSuccessPage orders={orders} lastOrderId={lastOrderId} />}
      />
      <Route
        path="/track-order"
        element={<TrackOrderPage orders={orders} showPopup={showPopup} />}
      />
      <Route
        path="/track-order.html"
        element={<TrackOrderPage orders={orders} showPopup={showPopup} />}
      />

      {/* Contact & Gift Cards */}
      <Route path="/contact" element={<ContactPage showPopup={showPopup} />} />
      <Route path="/contact.html" element={<ContactPage showPopup={showPopup} />} />
      <Route
        path="/gift-cards"
        element={
          <GiftCardsPage onAddToCart={onAddToCart} showPopup={showPopup} />
        }
      />
      <Route
        path="/gift-cards.html"
        element={
          <GiftCardsPage onAddToCart={onAddToCart} showPopup={showPopup} />
        }
      />

      {/* Remaining Product Detail Pages + Blog / Info / Brands / Legal Pages */}
      {remainingHtmlSlugs.map((slug) => (
        <React.Fragment key={slug}>
          <Route
            path={`/${slug}`}
            element={
              <HtmlPage
                slug={slug}
                compareIds={compareIds}
                reviews={reviews}
                currentUser={currentUser}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
                onAddReview={onAddReview}
                showPopup={showPopup}
              />
            }
          />
          <Route
            path={`/${slug}.html`}
            element={
              <HtmlPage
                slug={slug}
                compareIds={compareIds}
                reviews={reviews}
                currentUser={currentUser}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
                onAddReview={onAddReview}
                showPopup={showPopup}
              />
            }
          />
        </React.Fragment>
      ))}

      {/* 404 */}
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/404.html" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
