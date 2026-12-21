import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function PopupModal({ modal, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!modal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const variant = modal.type || 'info'; // 'error' | 'success' | 'info'
  const iconClass =
    variant === 'error'
      ? 'fa-solid fa-triangle-exclamation'
      : variant === 'success'
      ? 'fa-solid fa-circle-check'
      : 'fa-solid fa-circle-info';

  const handleAction = (action) => {
    onClose?.();
    if (action?.onClick) {
      action.onClick();
    } else if (action?.to) {
      navigate(action.to);
    }
  };

  return (
    <div
      className="g-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="g-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className={`g-modal is-${variant}`}>
        <button
          type="button"
          className="g-modal-close"
          aria-label="Close popup"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="g-modal-icon" aria-hidden="true">
          <i className={iconClass} />
        </div>

        <h2 id="g-modal-title">{modal.title}</h2>
        <p>{modal.message}</p>

        <div className="g-modal-actions">
          {modal.primaryAction ? (
            <button
              type="button"
              className="btn"
              onClick={() => handleAction(modal.primaryAction)}
            >
              {modal.primaryAction.label}
            </button>
          ) : (
            <button type="button" className="btn" onClick={onClose}>
              OK
            </button>
          )}

          {modal.secondaryAction && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => handleAction(modal.secondaryAction)}
            >
              {modal.secondaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PopupModal;
