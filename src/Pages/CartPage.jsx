import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatInrPrice, parseInrPrice } from '../data/vaultProducts';
import { resolveProductAsset } from '../data/productAssets';

const COUPONS = {
  SILVER500: { type: 'flat', value: 500, label: '₹500 off' },
  TECH10: { type: 'percent', value: 10, label: '10% off' },
  FREESHIP: { type: 'shipping', value: 0, label: 'Free express shipping' },
};

function CartPage({
  cartItems = [],
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onUpdateQty,
  onRemoveFromCart,
  onMoveToWishlist,
  onClearCart,
  showPopup,
}) {
  const [couponInput, setCouponInput] = useState(appliedCoupon?.code || '');

  useEffect(() => {
    document.title = 'Cart | G Gadgets';
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseInrPrice(item.price) * item.qty,
    0
  );

  const baseShipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;

  let discount = 0;
  let shipping = baseShipping;
  if (appliedCoupon && subtotal > 0) {
    if (appliedCoupon.type === 'flat') {
      discount = Math.min(appliedCoupon.value, subtotal);
    } else if (appliedCoupon.type === 'percent') {
      discount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.type === 'shipping') {
      shipping = 0;
    }
  }

  const total = Math.max(0, subtotal - discount) + shipping;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      showPopup?.({
        type: 'error',
        title: 'Enter Coupon Code',
        message: 'Type SILVER500, TECH10, or FREESHIP before clicking Apply.',
      });
      return;
    }
    const found = COUPONS[code];
    if (!found) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Coupon Code',
        message: `"${code}" is not valid. Try SILVER500, TECH10, or FREESHIP.`,
      });
      return;
    }
    const nextCoupon = { code, ...found };
    onApplyCoupon?.(nextCoupon);
    showPopup?.({
      type: 'success',
      title: 'Coupon Applied',
      message: `${code} (${found.label}) has been applied to your cart.`,
    });
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Cart
        </div>
        <h1>Your cart</h1>
        <p>
          {cartItems.reduce((s, i) => s + i.qty, 0)}{' '}
          {cartItems.reduce((s, i) => s + i.qty, 0) === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        {cartItems.length === 0 ? (
          <div className="box center" style={{ padding: '48px 24px' }}>
            <h2>Your cart is empty</h2>
            <p style={{ marginTop: '8px', marginBottom: '20px' }}>
              Explore our phones, laptops, audio gear, and G L-A collector editions.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link className="btn" to="/shop">
                Shop all products
              </Link>
              <Link className="btn ghost" to="/L-A">
                Visit G L-A Vault
              </Link>
            </div>
          </div>
        ) : (
          <div className="side">
            <div>
              {cartItems.map((item) => {
                const unitPrice = parseInrPrice(item.price);
                const resolvedImage = resolveProductAsset(item) || item.image;
                return (
                  <div className="item" key={item.id}>
                    <img
                      src={resolvedImage}
                      alt={item.name}
                      style={item.imageStyle}
                    />
                    <div className="grow">
                      <Link to={`/product-${item.baseId || item.id}`}>
                        {item.name}
                      </Link>
                      {item.variant && (
                        <div style={{ fontSize: '12px', color: 'var(--mute)' }}>
                          {item.variant}
                        </div>
                      )}
                      <p style={{ margin: '4px 0 0' }}>
                        {formatInrPrice(unitPrice)} each ·{' '}
                        <strong style={{ color: '#fff' }}>
                          {formatInrPrice(unitPrice * item.qty)}
                        </strong>
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          alignItems: 'center',
                          marginTop: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <button
                          type="button"
                          className="chip"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQty?.(item.id, -1)}
                        >
                          −
                        </button>
                        <span style={{ minWidth: '24px', textAlign: 'center' }}>
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          className="chip"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onUpdateQty?.(item.id, 1)}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="chip"
                          onClick={() =>
                            onMoveToWishlist?.(item.baseId || item.id, item.id)
                          }
                        >
                          Move to wishlist
                        </button>
                        <button
                          type="button"
                          className="chip"
                          onClick={() => onRemoveFromCart?.(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <Link className="btn ghost" to="/shop">
                  ← Continue shopping
                </Link>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    onClearCart?.();
                    showPopup?.({
                      type: 'info',
                      title: 'Cart Cleared',
                      message: 'All items were removed from your cart.',
                    });
                  }}
                >
                  Clear cart
                </button>
              </div>
            </div>

            <aside className="box">
              <h3>Order summary</h3>
              <form className="coupon-row" onSubmit={handleApplyCoupon} noValidate>
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon (SILVER500, TECH10)"
                  aria-label="Coupon code"
                />
                <button type="submit" className="btn ghost">
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '12px',
                    color: 'var(--ok)',
                    marginBottom: '10px',
                  }}
                >
                  <span>
                    Applied: <strong>{appliedCoupon.code}</strong> ({appliedCoupon.label})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveCoupon?.();
                      setCouponInput('');
                    }}
                    style={{
                      background: 'transparent',
                      border: 0,
                      color: 'var(--mute)',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="line">
                <span>Subtotal</span>
                <span>{formatInrPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="line" style={{ color: 'var(--ok)' }}>
                  <span>Discount</span>
                  <span>−{formatInrPrice(discount)}</span>
                </div>
              )}
              <div className="line">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatInrPrice(shipping)}</span>
              </div>
              <div className="line total">
                <span>Total</span>
                <span>{formatInrPrice(total)}</span>
              </div>

              <Link className="btn full" to="/checkout" style={{ marginTop: '16px' }}>
                Proceed to checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default CartPage;
