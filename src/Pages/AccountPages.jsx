import React, { useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatInrPrice } from '../data/vaultProducts';
import { useFormState } from '../hooks/useFormValidation';

function validateProfile(values) {
  const errs = {};
  if (values.name.trim().length < 2) {
    errs.name = 'Full name must be at least 2 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (!/^[0-9]{10}$/.test(values.mobile.trim())) {
    errs.mobile = 'Mobile number must be exactly 10 digits.';
  }
  return errs;
}

function validateAddress(values) {
  const errs = {};
  if (values.fullName.trim().length < 2) errs.fullName = 'Full name is required.';
  if (!/^[0-9]{10}$/.test(values.mobile.trim())) {
    errs.mobile = 'Enter a 10-digit mobile number.';
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errs.email = 'Enter a valid email address.';
  }
  if (values.street.trim().length < 4) errs.street = 'Enter street address.';
  if (!values.city.trim()) errs.city = 'City is required.';
  if (!values.state.trim()) errs.state = 'State is required.';
  if (!/^[0-9]{6}$/.test(values.pin.trim())) errs.pin = 'Enter a valid 6-digit PIN.';
  return errs;
}

function AccountLayout({ active, title, currentUser, onLogout, showPopup, children }) {
  const navigate = useNavigate();

  const handleLogoutClick = (e) => {
    e.preventDefault();
    onLogout?.();
    showPopup?.({
      type: 'success',
      title: 'Logged Out',
      message: 'You have been signed out safely.',
      primaryAction: { label: 'Login Again', to: '/login' },
      secondaryAction: { label: 'Back to Home', to: '/' },
    });
    navigate('/login');
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / {title}
        </div>
        <h1>{title}</h1>
        {currentUser && (
          <p>
            Signed in as <strong style={{ color: '#fff' }}>{currentUser.name}</strong> (
            {currentUser.email})
          </p>
        )}
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="acct">
          <aside>
            <Link to="/account" className={active === 'account' ? 'on' : undefined}>
              Overview
            </Link>
            <Link to="/profile" className={active === 'profile' ? 'on' : undefined}>
              Profile
            </Link>
            <Link to="/orders" className={active === 'orders' ? 'on' : undefined}>
              My orders
            </Link>
            <Link to="/addresses" className={active === 'addresses' ? 'on' : undefined}>
              Addresses
            </Link>
            <Link to="/wishlist">Wishlist</Link>
            {currentUser ? (
              <a href="/login" onClick={handleLogoutClick}>
                Log out
              </a>
            ) : (
              <Link to="/login">Log in</Link>
            )}
          </aside>

          <div>
            {!currentUser ? (
              <div className="box" style={{ padding: '28px' }}>
                <h2>Please sign in to access {title.toLowerCase()}</h2>
                <p style={{ marginTop: '8px', marginBottom: '20px' }}>
                  Sign in with your account or register a new account in seconds.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Link className="btn" to="/login">
                    Login
                  </Link>
                  <Link className="btn ghost" to="/signup">
                    Create account
                  </Link>
                </div>
              </div>
            ) : (
              children
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export function AccountPage({
  currentUser,
  orders = [],
  wishlist = [],
  addresses = [],
  onLogout,
  showPopup,
}) {
  useEffect(() => {
    document.title = 'My account | G Gadgets';
  }, []);

  return (
    <AccountLayout
      active="account"
      title="My account"
      currentUser={currentUser}
      onLogout={onLogout}
      showPopup={showPopup}
    >
      <div className="cols">
        <div className="box">
          <h3>
            <i className="fa-solid fa-box context-icon" aria-hidden="true" />
            Orders
          </h3>
          <p>
            {orders.length} {orders.length === 1 ? 'order' : 'orders'} ·{' '}
            <Link to="/orders">
              <u>View</u>
            </Link>
          </p>
        </div>

        <div className="box">
          <h3>
            <i className="fa-solid fa-heart context-icon" aria-hidden="true" />
            Wishlist
          </h3>
          <p>
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} ·{' '}
            <Link to="/wishlist">
              <u>View</u>
            </Link>
          </p>
        </div>

        <div className="box">
          <h3>
            <i className="fa-solid fa-location-dot context-icon" aria-hidden="true" />
            Addresses
          </h3>
          <p>
            {addresses.length} saved ·{' '}
            <Link to="/addresses">
              <u>Manage</u>
            </Link>
          </p>
        </div>
      </div>
    </AccountLayout>
  );
}

export function ProfilePage({
  currentUser,
  onUpdateProfile,
  onLogout,
  showPopup,
}) {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const mobileRef = useRef(null);

  const {
    values,
    errors,
    touched,
    setValues,
    setFieldValue,
    handleBlur,
    validateAll,
  } = useFormState(
    {
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      mobile: currentUser?.mobile || '',
    },
    validateProfile
  );

  useEffect(() => {
    document.title = 'Profile | G Gadgets';
  }, []);

  useEffect(() => {
    if (currentUser) {
      setValues({
        name: currentUser.name || '',
        email: currentUser.email || '',
        mobile: currentUser.mobile || '',
      });
    }
  }, [currentUser, setValues]);

  const hasChanges = useMemo(() => {
    if (!currentUser) return false;
    return (
      values.name.trim() !== (currentUser.name || '') ||
      values.email.trim().toLowerCase() !== (currentUser.email || '').toLowerCase() ||
      values.mobile.trim() !== (currentUser.mobile || '')
    );
  }, [values, currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: nextErrors } = validateAll();
    if (!valid) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.mobile) mobileRef.current?.focus();
      const firstMsg = Object.values(nextErrors).find(Boolean);
      showPopup?.({
        type: 'error',
        title: 'Invalid Profile Input',
        message: firstMsg || 'Please correct the highlighted fields.',
      });
      return;
    }

    onUpdateProfile?.({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      mobile: values.mobile.trim(),
    });
    showPopup?.({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your account profile details have been saved.',
    });
  };

  return (
    <AccountLayout
      active="profile"
      title="Profile"
      currentUser={currentUser}
      onLogout={onLogout}
      showPopup={showPopup}
    >
      <div className="box">
        <form onSubmit={handleSubmit} noValidate>
          <label className="f">
            Full name
            <input
              ref={nameRef}
              type="text"
              value={values.name}
              onChange={(e) => setFieldValue('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              required
            />
            {touched.name && errors.name && (
              <span className="field-err">{errors.name}</span>
            )}
          </label>

          <label className="f">
            Email
            <input
              ref={emailRef}
              type="email"
              value={values.email}
              onChange={(e) => setFieldValue('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              required
            />
            {touched.email && errors.email && (
              <span className="field-err">{errors.email}</span>
            )}
          </label>

          <label className="f">
            Mobile
            <input
              ref={mobileRef}
              type="tel"
              value={values.mobile}
              onChange={(e) =>
                setFieldValue('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              onBlur={() => handleBlur('mobile')}
              placeholder="10-digit number"
              required
            />
            {touched.mobile && errors.mobile && (
              <span className="field-err">{errors.mobile}</span>
            )}
          </label>

          <button type="submit" className="btn full">
            {hasChanges ? 'Save changes' : 'Save profile'}
          </button>
        </form>
      </div>
    </AccountLayout>
  );
}

export function OrdersPage({ currentUser, orders = [], onLogout, showPopup }) {
  useEffect(() => {
    document.title = 'My orders | G Gadgets';
  }, []);

  return (
    <AccountLayout
      active="orders"
      title="My orders"
      currentUser={currentUser}
      onLogout={onLogout}
      showPopup={showPopup}
    >
      {orders.length === 0 ? (
        <div className="box">
          <p style={{ marginBottom: '12px' }}>You have not placed any orders yet.</p>
          <Link className="btn" to="/shop">
            Start shopping
          </Link>
        </div>
      ) : (
        <div>
          {orders.map((order) => {
            const firstItem = order.items?.[0];
            return (
              <div className="item" key={order.id}>
                <img
                  src={
                    firstItem?.image ||
                    '/images/products/official/airpods-max/official-1.jpg'
                  }
                  alt={firstItem?.name || order.id}
                  loading="lazy"
                />
                <div className="grow">
                  <Link to={firstItem ? `/product-${firstItem.id}` : '/orders'}>
                    {firstItem?.name || `Order ${order.id}`}
                    {order.items?.length > 1
                      ? ` + ${order.items.length - 1} more`
                      : ''}
                  </Link>
                  <p style={{ margin: '4px 0 0' }}>
                    Order {order.id} · {order.status} · {formatInrPrice(order.total)}
                  </p>
                </div>
                <div>
                  <Link className="btn ghost" to={`/track-order?id=${order.id}`}>
                    Track
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AccountLayout>
  );
}

export function AddressesPage({
  currentUser,
  addresses = [],
  onAddAddress,
  onRemoveAddress,
  onLogout,
  showPopup,
}) {
  const {
    values,
    errors,
    touched,
    setValues,
    setFieldValue,
    handleBlur,
    validateAll,
    resetForm,
  } = useFormState(
    {
      label: 'Home',
      fullName: currentUser?.name || '',
      mobile: currentUser?.mobile || '',
      email: currentUser?.email || '',
      street: '',
      city: '',
      state: '',
      pin: '',
    },
    validateAddress
  );

  useEffect(() => {
    document.title = 'Addresses | G Gadgets';
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    setValues((prev) => ({
      ...prev,
      fullName: prev.fullName || currentUser.name || '',
      mobile: prev.mobile || currentUser.mobile || '',
      email: prev.email || currentUser.email || '',
    }));
  }, [currentUser, setValues]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: nextErrors } = validateAll();
    if (!valid) {
      const firstMsg = Object.values(nextErrors).find(Boolean);
      showPopup?.({
        type: 'error',
        title: 'Invalid Address Details',
        message: firstMsg || 'Please complete all required address fields.',
      });
      return;
    }

    onAddAddress?.({
      id: 'addr-' + Date.now(),
      label: values.label.trim() || 'Saved',
      fullName: values.fullName.trim(),
      mobile: values.mobile.trim(),
      email: values.email.trim(),
      street: values.street.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
      pin: values.pin.trim(),
    });

    resetForm({
      label: 'Home',
      fullName: currentUser?.name || '',
      mobile: currentUser?.mobile || '',
      email: currentUser?.email || '',
      street: '',
      city: '',
      state: '',
      pin: '',
    });

    showPopup?.({
      type: 'success',
      title: 'Address Saved',
      message: 'Your new delivery address has been added.',
    });
  };

  return (
    <AccountLayout
      active="addresses"
      title="Addresses"
      currentUser={currentUser}
      onLogout={onLogout}
      showPopup={showPopup}
    >
      <div style={{ display: 'grid', gap: '14px', marginBottom: '22px' }}>
        {addresses.map((addr) => (
          <div
            className="box"
            key={addr.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <div>
              <h3>{addr.label}</h3>
              <p style={{ margin: 0 }}>
                {addr.fullName}, {addr.street}, {addr.city}{' '}
                {addr.state ? `${addr.state} ` : ''}
                {addr.pin} · {addr.mobile}
              </p>
            </div>
            {addresses.length > 1 && (
              <button
                type="button"
                className="btn ghost"
                onClick={() => onRemoveAddress?.(addr.id)}
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="box">
        <h3>Add new address</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="row">
            <label className="f">
              Label (Home / Work)
              <input
                type="text"
                value={values.label}
                onChange={(e) => setFieldValue('label', e.target.value)}
                placeholder="Home"
              />
            </label>
            <label className="f">
              Full name
              <input
                type="text"
                value={values.fullName}
                onChange={(e) => setFieldValue('fullName', e.target.value)}
                onBlur={() => handleBlur('fullName')}
                required
              />
              {touched.fullName && errors.fullName && (
                <span className="field-err">{errors.fullName}</span>
              )}
            </label>
          </div>
          <div className="row">
            <label className="f">
              Mobile number
              <input
                type="tel"
                value={values.mobile}
                onChange={(e) =>
                  setFieldValue('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
                }
                onBlur={() => handleBlur('mobile')}
                placeholder="10-digit number"
                required
              />
              {touched.mobile && errors.mobile && (
                <span className="field-err">{errors.mobile}</span>
              )}
            </label>
            <label className="f">
              Email
              <input
                type="email"
                value={values.email}
                onChange={(e) => setFieldValue('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                required
              />
              {touched.email && errors.email && (
                <span className="field-err">{errors.email}</span>
              )}
            </label>
          </div>
          <label className="f">
            Address
            <input
              type="text"
              value={values.street}
              onChange={(e) => setFieldValue('street', e.target.value)}
              onBlur={() => handleBlur('street')}
              placeholder="House no, street, area"
              required
            />
            {touched.street && errors.street && (
              <span className="field-err">{errors.street}</span>
            )}
          </label>
          <div className="row">
            <label className="f">
              City
              <input
                type="text"
                value={values.city}
                onChange={(e) => setFieldValue('city', e.target.value)}
                onBlur={() => handleBlur('city')}
                required
              />
              {touched.city && errors.city && (
                <span className="field-err">{errors.city}</span>
              )}
            </label>
            <label className="f">
              State
              <input
                type="text"
                value={values.state}
                onChange={(e) => setFieldValue('state', e.target.value)}
                onBlur={() => handleBlur('state')}
                required
              />
              {touched.state && errors.state && (
                <span className="field-err">{errors.state}</span>
              )}
            </label>
          </div>
          <label className="f">
            PIN code
            <input
              type="text"
              value={values.pin}
              onChange={(e) =>
                setFieldValue('pin', e.target.value.replace(/\D/g, '').slice(0, 6))
              }
              onBlur={() => handleBlur('pin')}
              placeholder="6-digit PIN"
              required
            />
            {touched.pin && errors.pin && (
              <span className="field-err">{errors.pin}</span>
            )}
          </label>
          <button type="submit" className="btn full">
            Save address
          </button>
        </form>
      </div>
    </AccountLayout>
  );
}
