import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found | G Gadgets';
  }, []);

  return (
    <main>
      <div
        style={{
          minHeight: '60vh',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
          padding: '64px 20px',
        }}
      >
        <div>
          <div
            style={{
              font: '700 clamp(64px,14vw,120px)/1 "Chakra Petch", sans-serif',
              color: 'var(--silver)',
              marginBottom: '12px',
            }}
          >
            404
          </div>
          <h1 style={{ fontWeight: 300, fontSize: '32px', marginBottom: '10px' }}>
            Page not found
          </h1>
          <p style={{ color: 'var(--mute)', maxWidth: '440px', margin: '0 auto 24px' }}>
            The page or gadget you requested could not be found. Explore our
            monochrome lineup or limited editions below.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link className="btn" to="/">
              Back to Home
            </Link>
            <Link className="btn ghost" to="/shop">
              All Products
            </Link>
            <Link className="btn ghost" to="/L-A">
              G L-A Vault
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default NotFoundPage;
