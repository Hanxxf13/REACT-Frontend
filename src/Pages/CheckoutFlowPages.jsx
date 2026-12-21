import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { formatInrPrice, parseInrPrice } from '../data/vaultProducts';

function computeCartTotals(cartItems, appliedCoupon) {
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalSelling = cartItems.reduce(
    (sum, item) => sum + parseInrPrice(item.price) * item.qty,
    0
  );
  const totalMrp = cartItems.reduce((sum, item) => {
    const mrp = item.oldPrice ? parseInrPrice(item.oldPrice) : parseInrPrice(item.price);
    return sum + mrp * item.qty;
  }, 0);
  const itemDiscount = Math.max(0, totalMrp - totalSelling);
  const couponDiscount = appliedCoupon?.discountAmount
    ? Math.min(appliedCoupon.discountAmount, totalSelling)
    : 0;
  const delivery = totalSelling > 0 && totalSelling < 999 ? 99 : 0;
  const finalTotal = Math.max(0, totalSelling - couponDiscount + delivery);
  return {
    totalCount,
    totalMrp,
    itemDiscount,
    couponDiscount,
    delivery,
    finalTotal,
  };
}

function PriceSummaryBox({ cartItems, appliedCoupon }) {
  const { totalCount, totalMrp, itemDiscount, couponDiscount, delivery, finalTotal } =
    computeCartTotals(cartItems, appliedCoupon);

  return (
    <div className="box">
      <h3>Price details</h3>
      <div className="line">
        <span>
          MRP ({totalCount} {totalCount === 1 ? 'item' : 'items'})
        </span>
        <span>{formatInrPrice(totalMrp)}</span>
      </div>
      <div className="line">
        <span>Discount</span>
        <span style={{ color: 'var(--ok)' }}>−{formatInrPrice(itemDiscount)}</span>
      </div>
      {couponDiscount > 0 && (
        <div className="line">
          <span>Coupon ({appliedCoupon.code})</span>
          <span style={{ color: 'var(--ok)' }}>−{formatInrPrice(couponDiscount)}</span>
        </div>
      )}
      <div className="line">
        <span>Delivery</span>
        <span style={{ color: delivery === 0 ? 'var(--ok)' : 'var(--text)' }}>
          {delivery === 0 ? 'Free' : formatInrPrice(delivery)}
        </span>
      </div>
      <div className="line total">
        <span>Total</span>
        <span>{formatInrPrice(finalTotal)}</span>
      </div>
    </div>
  );
}

export function CheckoutPage({
  cartItems = [],
  appliedCoupon,
  addresses = [],
  currentUser,
  shippingInfo,
  onSaveShipping,
  showPopup,
}) {
  const navigate = useNavigate();
  const defaultAddr = addresses[0];
  const [fullName, setFullName] = useState(
    shippingInfo?.fullName || defaultAddr?.fullName || currentUser?.name || ''
  );
  const [mobile, setMobile] = useState(
    shippingInfo?.mobile || defaultAddr?.mobile || currentUser?.mobile || ''
  );
  const [email, setEmail] = useState(
    shippingInfo?.email || defaultAddr?.email || currentUser?.email || ''
  );
  const [street, setStreet] = useState(shippingInfo?.street || defaultAddr?.street || '');
  const [city, setCity] = useState(shippingInfo?.city || defaultAddr?.city || '');
  const [state, setState] = useState(shippingInfo?.state || defaultAddr?.state || '');
  const [pin, setPin] = useState(shippingInfo?.pin || defaultAddr?.pin || '');

  useEffect(() => {
    document.title = 'Checkout | G Gadgets';
  }, []);

  const fillAddress = (addr) => {
    setFullName(addr.fullName || '');
    setMobile(addr.mobile || '');
    setEmail(addr.email || currentUser?.email || '');
    setStreet(addr.street || '');
    setCity(addr.city || '');
    setState(addr.state || '');
    setPin(addr.pin || '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      showPopup?.({
        type: 'error',
        title: 'Cart is Empty',
        message: 'Add at least one product before proceeding to checkout.',
        primaryAction: { label: 'Browse Shop', to: '/shop' },
      });
      return;
    }
    if (fullName.trim().length < 2 || !street.trim() || !city.trim() || !state.trim()) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Address',
        message: 'Please fill out your full name, street address, city, and state.',
      });
      return;
    }
    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Mobile Number',
        message: 'Please enter a valid 10-digit mobile number.',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please enter a valid email address for order confirmation.',
      });
      return;
    }
    if (!/^[0-9]{6}$/.test(pin.trim())) {
      showPopup?.({
        type: 'error',
        title: 'Invalid PIN Code',
        message: 'Please enter a valid 6-digit PIN code.',
      });
      return;
    }

    onSaveShipping?.({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email.trim().toLowerCase(),
      street: street.trim(),
      city: city.trim(),
      state: state.trim(),
      pin: pin.trim(),
    });
    navigate('/payment');
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / Checkout
        </div>
        <h1>Checkout</h1>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="steps">
          <div className="done">
            <i className="fa-solid fa-bag-shopping" aria-hidden="true" />
            Cart
          </div>
          <div className="done">
            <i className="fa-solid fa-location-dot" aria-hidden="true" />
            Address
          </div>
          <div>
            <i className="fa-solid fa-credit-card" aria-hidden="true" />
            Payment
          </div>
          <div>
            <i className="fa-solid fa-circle-check" aria-hidden="true" />
            Done
          </div>
        </div>

        <div className="side">
          <div className="box">
            <h2>Delivery address</h2>
            {addresses.length > 0 && (
              <div style={{ margin: '12px 0 18px' }}>
                <div style={{ fontSize: '12px', color: 'var(--mute)', marginBottom: '8px' }}>
                  Quick fill from saved addresses:
                </div>
                <div className="chips">
                  {addresses.map((addr) => (
                    <button
                      type="button"
                      key={addr.id}
                      className="chip"
                      onClick={() => fillAddress(addr)}
                    >
                      {addr.label} · {addr.city}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="row">
                <label className="f">
                  Full name
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Demo User"
                    required
                  />
                </label>
                <label className="f">
                  Mobile number
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    placeholder="10-digit number"
                    required
                  />
                </label>
              </div>
              <label className="f">
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="f">
                Address
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="House no, street, area"
                  required
                />
              </label>
              <div className="row">
                <label className="f">
                  City
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </label>
                <label className="f">
                  State
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />
                </label>
              </div>
              <label className="f">
                PIN code
                <input
                  type="text"
                  value={pin}
                  onChange={(e) =>
                    setPin(e.target.value.replace(/\D/g, '').slice(0, 6))
                  }
                  placeholder="6-digit PIN"
                  required
                />
              </label>
              <button type="submit" className="btn full">
                Continue to payment
              </button>
            </form>
          </div>

          <PriceSummaryBox cartItems={cartItems} appliedCoupon={appliedCoupon} />
        </div>
      </div>
    </main>
  );
}

export function PaymentPage({
  cartItems = [],
  appliedCoupon,
  shippingInfo,
  onPlaceOrder,
  showPopup,
}) {
  const navigate = useNavigate();
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [paymentErr, setPaymentErr] = useState('');

  useEffect(() => {
    document.title = 'Payment | G Gadgets';
  }, []);

  const { finalTotal } = computeCartTotals(cartItems, appliedCoupon);

  const completeOrder = (methodLabel) => {
    if (cartItems.length === 0) {
      showPopup?.({
        type: 'error',
        title: 'Cart is Empty',
        message: 'Your cart has no items to pay for.',
        primaryAction: { label: 'Browse Shop', to: '/shop' },
      });
      return;
    }

    const createdOrder = onPlaceOrder?.({
      method: methodLabel,
      shippingInfo,
      total: finalTotal,
    });

    showPopup?.({
      type: 'success',
      title: 'Order Placed Successfully!',
      message: `Order ${createdOrder?.id || ''} for ${formatInrPrice(finalTotal)} is confirmed.`,
      primaryAction: { label: 'View Confirmation', to: '/order-success' },
    });
    navigate('/order-success');
  };

  const handleUpiSubmit = (e) => {
    e.preventDefault();
    if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,}$/.test(upiId.trim())) {
      const msg = 'Please enter a valid UPI ID (e.g., alex@okbank).';
      setPaymentErr(msg);
      showPopup?.({
        type: 'error',
        title: 'Invalid UPI ID',
        message: msg,
      });
      return;
    }
    setPaymentErr('');
    completeOrder(`UPI (${upiId.trim()})`);
  };

  const handleCardSubmit = (e) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\s+/g, '');
    if (cardName.trim().length < 2) {
      const msg = 'Please enter the name shown on the card.';
      setPaymentErr(msg);
      showPopup?.({
        type: 'error',
        title: 'Invalid Cardholder Name',
        message: msg,
      });
      return;
    }
    if (!/^[0-9]{16}$/.test(digits)) {
      const msg = 'Please enter a 16-digit demo card number.';
      setPaymentErr(msg);
      showPopup?.({
        type: 'error',
        title: 'Invalid Card Number',
        message: msg,
      });
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiry.trim())) {
      const msg = 'Please enter expiry in MM/YY format.';
      setPaymentErr(msg);
      showPopup?.({
        type: 'error',
        title: 'Invalid Expiry Date',
        message: msg,
      });
      return;
    }
    if (!/^[0-9]{3,4}$/.test(cvv.trim())) {
      const msg = 'Please enter a 3 or 4 digit CVV.';
      setPaymentErr(msg);
      showPopup?.({
        type: 'error',
        title: 'Invalid CVV',
        message: msg,
      });
      return;
    }
    setPaymentErr('');
    completeOrder(`Card ending •••• ${digits.slice(-4)}`);
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / <Link to="/checkout">Checkout</Link> / Payment
        </div>
        <h1>Payment</h1>
        <p>Demo checkout. No money is taken.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="steps">
          <div className="done">
            <i className="fa-solid fa-bag-shopping" aria-hidden="true" />
            Cart
          </div>
          <div className="done">
            <i className="fa-solid fa-location-dot" aria-hidden="true" />
            Address
          </div>
          <div className="done">
            <i className="fa-solid fa-credit-card" aria-hidden="true" />
            Payment
          </div>
          <div>
            <i className="fa-solid fa-circle-check" aria-hidden="true" />
            Done
          </div>
        </div>

        <div className="side">
          <div className="tabs box">
            <div>
              <button
                type="button"
                className={`tablabel ${method === 'upi' ? 'active' : ''}`}
                style={{ background: method === 'upi' ? 'var(--silver)' : 'transparent' }}
                onClick={() => setMethod('upi')}
              >
                <i className="fa-solid fa-mobile-screen-button" aria-hidden="true" />{' '}
                UPI
              </button>
              <button
                type="button"
                className={`tablabel ${method === 'card' ? 'active' : ''}`}
                style={{ background: method === 'card' ? 'var(--silver)' : 'transparent' }}
                onClick={() => setMethod('card')}
              >
                <i className="fa-solid fa-credit-card" aria-hidden="true" /> Card
              </button>
              <button
                type="button"
                className={`tablabel ${method === 'cod' ? 'active' : ''}`}
                style={{ background: method === 'cod' ? 'var(--silver)' : 'transparent' }}
                onClick={() => setMethod('cod')}
              >
                <i className="fa-solid fa-money-bill-wave" aria-hidden="true" /> Cash
                on delivery
              </button>
            </div>

            {method === 'upi' && (
              <div className="panel active">
                <form onSubmit={handleUpiSubmit} noValidate>
                  <label className="f">
                    UPI ID
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => {
                        setUpiId(e.target.value);
                        if (paymentErr) setPaymentErr('');
                      }}
                      placeholder="name@bank"
                      required
                    />
                  </label>
                  {paymentErr && <div className="notice-err" style={{ marginBottom: '12px' }}>{paymentErr}</div>}
                  <button type="submit" className="btn full">
                    Pay {formatInrPrice(finalTotal)}
                  </button>
                </form>
              </div>
            )}

            {method === 'card' && (
              <div className="panel active">
                <form onSubmit={handleCardSubmit} noValidate>
                  <label className="f">
                    Name on card
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => {
                        setCardName(e.target.value);
                        if (paymentErr) setPaymentErr('');
                      }}
                      placeholder="Demo User"
                      required
                    />
                  </label>
                  <label className="f">
                    Card number
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
                        setCardNumber(raw.replace(/(.{4})/g, '$1 ').trim());
                        if (paymentErr) setPaymentErr('');
                      }}
                      placeholder="4111 1111 1111 1111 (Demo only)"
                      required
                    />
                  </label>
                  <div className="row">
                    <label className="f">
                      Expiry
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                          const formatted =
                            digits.length > 2
                              ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                              : digits;
                          setExpiry(formatted);
                          if (paymentErr) setPaymentErr('');
                        }}
                        placeholder="MM/YY"
                        required
                      />
                    </label>
                    <label className="f">
                      CVV
                      <input
                        type="password"
                        value={cvv}
                        onChange={(e) => {
                          setCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                          if (paymentErr) setPaymentErr('');
                        }}
                        placeholder="123"
                        required
                      />
                    </label>
                  </div>
                  {paymentErr && <div className="notice-err" style={{ marginBottom: '12px' }}>{paymentErr}</div>}
                  <button type="submit" className="btn full">
                    Pay {formatInrPrice(finalTotal)}
                  </button>
                </form>
              </div>
            )}

            {method === 'cod' && (
              <div className="panel active">
                <p>Pay in cash when your order arrives.</p>
                <br />
                <button
                  type="button"
                  className="btn full"
                  onClick={() => completeOrder('Cash on Delivery')}
                >
                  Place order ({formatInrPrice(finalTotal)})
                </button>
              </div>
            )}
          </div>

          <PriceSummaryBox cartItems={cartItems} appliedCoupon={appliedCoupon} />
        </div>
      </div>
    </main>
  );
}

export function OrderSuccessPage({ orders = [], lastOrderId }) {
  useEffect(() => {
    document.title = 'Order placed | G Gadgets';
  }, []);

  const order = orders.find((o) => o.id === lastOrderId) || orders[0];

  return (
    <main>
      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="center" style={{ paddingTop: '60px' }}>
          <div className="steps">
            <div className="done">
              <i className="fa-solid fa-bag-shopping" aria-hidden="true" />
              Cart
            </div>
            <div className="done">
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              Address
            </div>
            <div className="done">
              <i className="fa-solid fa-credit-card" aria-hidden="true" />
              Payment
            </div>
            <div className="done">
              <i className="fa-solid fa-circle-check" aria-hidden="true" />
              Done
            </div>
          </div>

          <div className="tick">✓</div>
          <h1>Order placed</h1>
          <p>
            Order {order?.id || 'G-102845'} · {formatInrPrice(order?.total || 92699)}
            {order?.method ? ` · ${order.method}` : ''}
            <br />A confirmation will be sent to{' '}
            {order?.shippingInfo?.email || 'your email'}.
          </p>
          <br />
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn" to={`/track-order?id=${order?.id || 'G-102845'}`}>
              Track order
            </Link>
            <Link className="btn ghost" to="/shop">
              Keep shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export function TrackOrderPage({ orders = [], showPopup }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') || orders[0]?.id || 'G-102845';
  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [contactInput, setContactInput] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(
    orders.find((o) => o.id.toUpperCase() === initialId.toUpperCase()) || orders[0]
  );

  useEffect(() => {
    document.title = 'Track your order | G Gadgets';
  }, []);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setOrderIdInput(paramId);
      const found = orders.find((o) => o.id.toUpperCase() === paramId.toUpperCase());
      if (found) setSelectedOrder(found);
    }
  }, [searchParams, orders]);

  const handleTrack = (e) => {
    e.preventDefault();
    const q = orderIdInput.trim().toUpperCase();
    const found = orders.find((o) => o.id.toUpperCase() === q);
    if (!found) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Order ID',
        message: `No order found matching "${orderIdInput.trim()}". Try G-102845, G-101220, or an order you placed.`,
      });
      return;
    }
    setSelectedOrder(found);
    setSearchParams({ id: found.id });
  };

  const isDelivered = selectedOrder?.status === 'Delivered';

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Track your order
        </div>
        <h1>Track your order</h1>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="two">
          <div className="box">
            <form onSubmit={handleTrack} noValidate>
              <label className="f">
                Order ID
                <input
                  type="text"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  placeholder="G-102845"
                  required
                />
              </label>
              <label className="f">
                Email or mobile (optional)
                <input
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="you@example.com or 10-digit mobile"
                />
              </label>
              <button type="submit" className="btn full">
                Track
              </button>
            </form>

            {orders.length > 0 && (
              <div style={{ marginTop: '18px' }}>
                <div style={{ fontSize: '12px', color: 'var(--mute)', marginBottom: '8px' }}>
                  Recent orders:
                </div>
                <div className="chips">
                  {orders.slice(0, 4).map((o) => (
                    <button
                      type="button"
                      key={o.id}
                      className={`chip ${selectedOrder?.id === o.id ? 'active' : ''}`}
                      onClick={() => {
                        setOrderIdInput(o.id);
                        setSelectedOrder(o);
                        setSearchParams({ id: o.id });
                      }}
                    >
                      {o.id}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 style={{ marginBottom: '20px' }}>
              {selectedOrder?.id || 'G-102845'} · {selectedOrder?.status || 'Shipped'}
            </h2>
            <div className="track">
              <div className="done">
                <h3>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Order confirmed
                </h3>
                <p>{selectedOrder?.date || '16 Dec 2026'}</p>
              </div>
              <div className="done">
                <h3>
                  <i className="fa-solid fa-box" aria-hidden="true" />
                  Packed
                </h3>
                <p>{selectedOrder?.date || '16 Dec 2026'}</p>
              </div>
              <div className={isDelivered ? 'done' : 'now'}>
                <h3>
                  <i className="fa-solid fa-truck-fast" aria-hidden="true" />
                  Shipped
                </h3>
                <p>{isDelivered ? 'Dispatched from hub' : 'On the way'}</p>
              </div>
              <div className={isDelivered ? 'done' : ''}>
                <h3>
                  <i className="fa-solid fa-truck" aria-hidden="true" />
                  Out for delivery
                </h3>
                <p>{isDelivered ? 'Completed' : 'Expected in 2 days'}</p>
              </div>
              <div className={isDelivered ? 'done' : ''}>
                <h3>
                  <i className="fa-solid fa-house-circle-check" aria-hidden="true" />
                  Delivered
                </h3>
                {isDelivered && <p>Delivered safely</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
