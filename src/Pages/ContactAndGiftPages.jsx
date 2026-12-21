import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatInrPrice } from '../data/vaultProducts';
import { useFormState } from '../hooks/useFormValidation';

function validateContact(values) {
  const errs = {};
  if (values.name.trim().length < 2) errs.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) errs.subject = 'Please enter a subject.';
  if (values.message.trim().length < 5) errs.message = 'Please enter a short message.';
  return errs;
}

export function ContactPage({ showPopup }) {
  const { values, errors, touched, setFieldValue, handleBlur, validateAll, resetForm } =
    useFormState({ name: '', email: '', subject: '', message: '' }, validateContact);

  useEffect(() => {
    document.title = 'Contact us | G Gadgets';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: nextErrors } = validateAll();
    if (!valid) {
      const firstMsg = Object.values(nextErrors).find(Boolean);
      showPopup?.({
        type: 'error',
        title: 'Invalid Contact Form',
        message: firstMsg || 'Please complete all fields.',
      });
      return;
    }

    resetForm({ name: '', email: '', subject: '', message: '' });
    showPopup?.({
      type: 'success',
      title: 'Message Sent',
      message: 'Thanks for reaching out! Our team usually replies within one working day.',
    });
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Contact us
        </div>
        <h1>Contact us</h1>
        <p>We usually reply within one working day.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="two">
          <div className="box">
            <form onSubmit={handleSubmit} noValidate>
              <label className="f">
                Name
                <input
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
                Subject
                <input
                  type="text"
                  value={values.subject}
                  onChange={(e) => setFieldValue('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  required
                />
                {touched.subject && errors.subject && (
                  <span className="field-err">{errors.subject}</span>
                )}
              </label>
              <label className="f">
                Message
                <textarea
                  rows="5"
                  value={values.message}
                  onChange={(e) => setFieldValue('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  required
                />
                {touched.message && errors.message && (
                  <span className="field-err">{errors.message}</span>
                )}
              </label>
              <button type="submit" className="btn full">
                Send message
              </button>
            </form>
          </div>

          <div>
            <div className="box">
              <h3>
                <i className="fa-solid fa-envelope context-icon" aria-hidden="true" />
                Email
              </h3>
              <p>support@example.com</p>
            </div>
            <br />
            <div className="box">
              <h3>
                <i className="fa-solid fa-phone context-icon" aria-hidden="true" />
                Phone
              </h3>
              <p>+91 00000 00000 · Mon to Sat, 10am to 7pm</p>
            </div>
            <br />
            <div className="box">
              <h3>
                <i className="fa-solid fa-location-dot context-icon" aria-hidden="true" />
                Office
              </h3>
              <p>12 Sample Street, Bengaluru 560001</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

const GIFT_AMOUNTS = [500, 1000, 2500, 5000];

export function GiftCardsPage({ onAddToCart, showPopup }) {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(1000);
  const [recipientEmail, setRecipientEmail] = useState('');

  useEffect(() => {
    document.title = 'Gift cards | G Gadgets';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = recipientEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Recipient Email',
        message: 'Please enter a valid recipient email address.',
      });
      return;
    }

    onAddToCart?.({
      id: `gift-card-${amount}`,
      name: `G Digital Gift Card (${formatInrPrice(amount)})`,
      price: formatInrPrice(amount),
      image: '/images/products/official/apple-airtag/official-1.jpg',
      meta: `For ${cleanEmail}`,
    });

    showPopup?.({
      type: 'success',
      title: 'Gift Card Added',
      message: `${formatInrPrice(amount)} digital gift card for ${cleanEmail} has been added to your cart.`,
      primaryAction: { label: 'View Cart', to: '/cart' },
      secondaryAction: { label: 'Continue Shopping' },
    });
    setRecipientEmail('');
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Gift cards
        </div>
        <h1>Gift cards</h1>
        <p>Delivered by email.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="two">
          <div
            className="box"
            style={{
              background: 'linear-gradient(120deg, #1a1a1b, #55585a, #1a1a1b)',
              minHeight: '220px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="logo">G</div>
              <span style={{ fontSize: '20px', fontWeight: 600, color: '#fff' }}>
                {formatInrPrice(amount)}
              </span>
            </div>
            <div>
              <p style={{ color: '#fff', marginBottom: '4px' }}>G Digital Gift Card</p>
              <p style={{ color: '#d4d4d8', margin: 0, fontSize: '12px' }}>
                {recipientEmail ? `To: ${recipientEmail}` : 'Instant email delivery · Valid on G & G L-A'}
              </p>
            </div>
          </div>

          <div className="box">
            <div className="opts" style={{ marginBottom: '18px' }}>
              {GIFT_AMOUNTS.map((val) => (
                <React.Fragment key={val}>
                  <input
                    type="radio"
                    name="gift-amount"
                    id={`ga-${val}`}
                    checked={amount === val}
                    onChange={() => setAmount(val)}
                  />
                  <label htmlFor={`ga-${val}`}>{formatInrPrice(val)}</label>
                </React.Fragment>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <label className="f">
                Recipient email
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="friend@example.com"
                  required
                />
              </label>
              <button type="submit" className="btn full">
                Add to cart ({formatInrPrice(amount)})
              </button>
              <button
                type="button"
                className="btn ghost full"
                style={{ marginTop: '10px' }}
                onClick={() => navigate('/cart')}
              >
                Go to cart
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
