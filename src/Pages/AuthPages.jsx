import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormState } from '../hooks/useFormValidation';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[0-9]{10}$/;

function validateLogin(values) {
  const errs = {};
  if (!EMAIL_RE.test(values.email.trim())) {
    errs.email = 'Enter a valid email address.';
  }
  if (values.password.length < 8) {
    errs.password = 'Password must be at least 8 characters.';
  }
  return errs;
}

function validateSignup(values) {
  const errs = {};
  if (values.name.trim().length < 2) {
    errs.name = 'Full name must be at least 2 characters.';
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errs.email = 'Enter a valid email address.';
  }
  if (!MOBILE_RE.test(values.mobile.trim())) {
    errs.mobile = 'Mobile number must be exactly 10 digits.';
  }
  if (values.password.length < 8) {
    errs.password = 'Password must be at least 8 characters.';
  }
  if (values.confirmPassword && values.confirmPassword !== values.password) {
    errs.confirmPassword = 'Passwords do not match.';
  }
  return errs;
}

function validateForgot(values) {
  const errs = {};
  if (!EMAIL_RE.test(values.email.trim())) {
    errs.email = 'Enter a valid email address.';
  }
  return errs;
}

export function LoginPage({ currentUser, onLogin, showPopup }) {
  const navigate = useNavigate();
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const [showPw, setShowPw] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    values,
    errors,
    touched,
    setValues,
    setFieldValue,
    handleBlur,
    validateAll,
  } = useFormState({ email: '', password: '' }, validateLogin);

  useEffect(() => {
    document.title = 'Login | G Gadgets';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: nextErrors } = validateAll();
    if (!valid) {
      if (nextErrors.email) {
        emailRef.current?.focus();
        showPopup?.({
          type: 'error',
          title: 'Invalid User Email',
          message: nextErrors.email,
        });
      } else if (nextErrors.password) {
        passwordRef.current?.focus();
        showPopup?.({
          type: 'error',
          title: 'Invalid Password',
          message: nextErrors.password,
        });
      }
      return;
    }

    const cleanEmail = values.email.trim().toLowerCase();
    const result = onLogin?.(cleanEmail, values.password);
    if (!result?.ok) {
      setSubmitError(result?.message || 'Invalid user credentials.');
      showPopup?.({
        type: 'error',
        title: result?.reason === 'not_found' ? 'Invalid User' : 'Invalid Credentials',
        message:
          result?.message ||
          'No matching account found or incorrect password. Please try again or create a new account.',
        primaryAction: { label: 'Try Again' },
        secondaryAction: { label: 'Create Account', to: '/signup' },
      });
      return;
    }

    setSubmitError('');
    showPopup?.({
      type: 'success',
      title: 'Login Successful',
      message: `Welcome back, ${result.user.name}! You are now signed in.`,
      primaryAction: { label: 'Go to My Account', to: '/account' },
      secondaryAction: { label: 'Continue Shopping', to: '/shop' },
    });
  };

  if (currentUser) {
    return (
      <main>
        <div className="box auth center">
          <h1>Already signed in</h1>
          <p>
            Signed in as <strong style={{ color: '#fff' }}>{currentUser.name}</strong> (
            {currentUser.email}).
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
            <Link className="btn" to="/account">
              My Account
            </Link>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate('/shop')}
            >
              Shop
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="box auth">
        <h1>Login</h1>
        <p>Welcome back.</p>
        <br />

        <form onSubmit={handleSubmit} noValidate>
          <label className="f">
            Email
            <input
              ref={emailRef}
              type="email"
              value={values.email}
              onChange={(e) => {
                setFieldValue('email', e.target.value);
                if (submitError) setSubmitError('');
              }}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              required
            />
            {touched.email && errors.email && (
              <span className="field-err">{errors.email}</span>
            )}
          </label>

          <label className="f">
            Password
            <div className="pw-wrap">
              <input
                ref={passwordRef}
                type={showPw ? 'text' : 'password'}
                value={values.password}
                onChange={(e) => {
                  setFieldValue('password', e.target.value);
                  if (submitError) setSubmitError('');
                }}
                onBlur={() => handleBlur('password')}
                placeholder="Minimum 8 characters"
                style={{ paddingRight: '56px' }}
                required
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((prev) => !prev)}
              >
                {showPw ? 'Hide' : 'Show'}
              </button>
            </div>
            {touched.password && errors.password && (
              <span className="field-err">{errors.password}</span>
            )}
          </label>

          <p style={{ margin: '0 0 14px', textAlign: 'right' }}>
            <Link to="/forgot-password">Forgot password?</Link>
          </p>

          {submitError && (
            <div className="notice-err" style={{ marginBottom: '14px' }}>
              {submitError}
            </div>
          )}

          <button type="submit" className="btn full">
            Login
          </button>
        </form>

        <div
          style={{
            marginTop: '18px',
            padding: '10px 12px',
            border: '1px dashed var(--line)',
            fontSize: '12px',
            color: 'var(--mute)',
          }}
        >
          Demo user: <strong style={{ color: '#fff' }}>demo@example.com</strong> /{' '}
          <strong style={{ color: '#fff' }}>Demo@1234</strong>{' '}
          <button
            type="button"
            onClick={() => {
              setValues({ email: 'demo@example.com', password: 'Demo@1234' });
              setSubmitError('');
            }}
            style={{
              background: 'transparent',
              border: 0,
              color: 'var(--silver)',
              textDecoration: 'underline',
              cursor: 'pointer',
              font: 'inherit',
              padding: 0,
              marginLeft: '4px',
            }}
          >
            Fill
          </button>
        </div>

        <p className="center" style={{ marginTop: '18px' }}>
          New to G?{' '}
          <Link to="/signup">
            <u>Create an account</u>
          </Link>
        </p>
      </div>
    </main>
  );
}

export function SignupPage({ onSignup, showPopup }) {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const mobileRef = useRef(null);
  const passwordRef = useRef(null);
  const [showPw, setShowPw] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    values,
    errors,
    touched,
    setFieldValue,
    handleBlur,
    validateAll,
  } = useFormState(
    { name: '', email: '', mobile: '', password: '', confirmPassword: '' },
    validateSignup
  );

  useEffect(() => {
    document.title = 'Create account | G Gadgets';
  }, []);

  const passwordStrength = useMemo(() => {
    const pw = values.password;
    if (!pw) return null;
    let score = 0;
    if (pw.length >= 8) score += 1;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
    if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;
    if (score <= 1) return { label: 'Weak', color: '#fca5a5' };
    if (score === 2) return { label: 'Medium', color: '#fcd34d' };
    return { label: 'Strong', color: 'var(--ok)' };
  }, [values.password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: nextErrors } = validateAll();
    if (!valid) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.mobile) mobileRef.current?.focus();
      else if (nextErrors.password) passwordRef.current?.focus();

      const firstMsg = Object.values(nextErrors).find(Boolean);
      setSubmitError(firstMsg || 'Please fix the highlighted fields.');
      showPopup?.({
        type: 'error',
        title: 'Invalid Registration Details',
        message: firstMsg || 'Please check all required fields.',
      });
      return;
    }

    const result = onSignup?.({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      mobile: values.mobile.trim(),
      password: values.password,
    });

    if (!result?.ok) {
      setSubmitError(result?.message || 'Unable to create account.');
      showPopup?.({
        type: 'error',
        title: 'User Already Exists',
        message: result?.message || 'An account with this email already exists.',
        primaryAction: { label: 'Login Instead', to: '/login' },
        secondaryAction: { label: 'Try Another Email' },
      });
      return;
    }

    setSubmitError('');
    showPopup?.({
      type: 'success',
      title: 'Registration Successful',
      message: `Welcome to G Gadgets, ${result.user.name}! Your account has been created.`,
      primaryAction: { label: 'Go to My Account', to: '/account' },
      secondaryAction: { label: 'Explore Shop', to: '/shop' },
    });
  };

  return (
    <main>
      <div className="box auth">
        <h1>Create account</h1>
        <p>It takes a minute.</p>
        <br />

        <form onSubmit={handleSubmit} noValidate>
          <label className="f">
            Full name
            <input
              ref={nameRef}
              type="text"
              value={values.name}
              onChange={(e) => {
                setFieldValue('name', e.target.value);
                if (submitError) setSubmitError('');
              }}
              onBlur={() => handleBlur('name')}
              placeholder="Aarav Sharma"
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
              onChange={(e) => {
                setFieldValue('email', e.target.value);
                if (submitError) setSubmitError('');
              }}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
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
              placeholder="10-digit mobile number"
              required
            />
            {touched.mobile && errors.mobile && (
              <span className="field-err">{errors.mobile}</span>
            )}
          </label>

          <label className="f">
            Password
            <div className="pw-wrap">
              <input
                ref={passwordRef}
                type={showPw ? 'text' : 'password'}
                value={values.password}
                onChange={(e) => setFieldValue('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                placeholder="Minimum 8 characters"
                style={{ paddingRight: '56px' }}
                required
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((prev) => !prev)}
              >
                {showPw ? 'Hide' : 'Show'}
              </button>
            </div>
            {passwordStrength && (
              <span
                style={{
                  display: 'block',
                  fontSize: '11px',
                  marginTop: '4px',
                  color: passwordStrength.color,
                }}
              >
                Strength: {passwordStrength.label}
              </span>
            )}
            {touched.password && errors.password && (
              <span className="field-err">{errors.password}</span>
            )}
          </label>

          <label className="f">
            Confirm password
            <input
              type={showPw ? 'text' : 'password'}
              value={values.confirmPassword}
              onChange={(e) => setFieldValue('confirmPassword', e.target.value)}
              onBlur={() => handleBlur('confirmPassword')}
              placeholder="Re-enter password"
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <span className="field-err">{errors.confirmPassword}</span>
            )}
          </label>

          {submitError && (
            <div className="notice-err" style={{ marginBottom: '14px' }}>
              {submitError}
            </div>
          )}

          <button type="submit" className="btn full">
            Sign up
          </button>
        </form>

        <p className="center" style={{ marginTop: '18px' }}>
          Have an account?{' '}
          <Link to="/login">
            <u>Login</u>
          </Link>
        </p>
      </div>
    </main>
  );
}

export function ForgotPasswordPage({ users = [], showPopup }) {
  const emailRef = useRef(null);
  const { values, errors, touched, setFieldValue, handleBlur, validateAll, resetForm } =
    useFormState({ email: '' }, validateForgot);

  useEffect(() => {
    document.title = 'Reset password | G Gadgets';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: nextErrors } = validateAll();
    if (!valid) {
      emailRef.current?.focus();
      showPopup?.({
        type: 'error',
        title: 'Invalid Email',
        message: nextErrors.email,
      });
      return;
    }

    const cleanEmail = values.email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === cleanEmail);
    if (!exists) {
      showPopup?.({
        type: 'error',
        title: 'Invalid User',
        message: `No account is registered with "${cleanEmail}". Please check the email or create a new account.`,
        primaryAction: { label: 'Create Account', to: '/signup' },
        secondaryAction: { label: 'Try Again' },
      });
      return;
    }

    showPopup?.({
      type: 'success',
      title: 'Reset Link Sent',
      message: `A password reset link has been sent to ${cleanEmail} (demo store).`,
      primaryAction: { label: 'Back to Login', to: '/login' },
    });
    resetForm({ email: '' });
  };

  return (
    <main>
      <div className="box auth">
        <h1>Reset password</h1>
        <p>We will email you a reset link.</p>
        <br />
        <form onSubmit={handleSubmit} noValidate>
          <label className="f">
            Email
            <input
              ref={emailRef}
              type="email"
              value={values.email}
              onChange={(e) => setFieldValue('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              required
            />
            {touched.email && errors.email && (
              <span className="field-err">{errors.email}</span>
            )}
          </label>
          <button type="submit" className="btn full">
            Send link
          </button>
        </form>
        <p className="center" style={{ marginTop: '18px' }}>
          <Link to="/login">
            <u>Back to login</u>
          </Link>
        </p>
      </div>
    </main>
  );
}
