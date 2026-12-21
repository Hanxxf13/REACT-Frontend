import React from 'react';
import { useNavigate } from 'react-router-dom';

function ToastBanner({ toast, onClose }) {
  const navigate = useNavigate();
  if (!toast) return null;

  const variant = toast.type || 'success';

  return (
    <div className={`g-toast is-${variant}`} role="status" aria-live="polite">
      <i
        className={
          variant === 'error'
            ? 'fa-solid fa-circle-exclamation'
            : 'fa-solid fa-circle-check'
        }
        style={{ color: variant === 'error' ? '#fca5a5' : 'var(--ok)' }}
        aria-hidden="true"
      />
      <span style={{ flex: 1 }}>{toast.message}</span>
      {toast.actionTo && toast.actionLabel && (
        <button
          type="button"
          className="g-toast-action"
          onClick={() => {
            onClose?.();
            navigate(toast.actionTo);
          }}
        >
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        className="g-toast-close"
        aria-label="Dismiss notification"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}

export default ToastBanner;
