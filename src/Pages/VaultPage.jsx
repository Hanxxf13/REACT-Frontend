import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { VAULT_CATALOG } from '../data/vaultCatalog';

import laFerrari2Img from '../Asset/la-ferrari-2.png';
import rogG161Img from '../Asset/rog-g16-1.png';

// Batman Edition front view image (change to .png if the file in src/Asset is .png)
import batmanFront from '../Asset/01_Front_View.jpg';

const batmanAssetMap =
  typeof import.meta !== 'undefined' && typeof import.meta.glob === 'function'
    ? import.meta.glob('../Asset/01_Front_View.*', {
        eager: true,
        import: 'default',
      })
    : {};

const RESOLVED_BATMAN_FRONT =
  Object.values(batmanAssetMap)[0] || batmanFront || rogG161Img;

const VAULT_IMAGE_OVERRIDES = {
  'ferrari-h95': laFerrari2Img,
  'rog-acrnm': rogG161Img,
  'rog-batman': RESOLVED_BATMAN_FRONT,
  'rog-phone-6-batman': RESOLVED_BATMAN_FRONT,
};

function isBatmanId(id) {
  const normalized = String(id || '').trim().toLowerCase();
  return (
    normalized === 'rog-batman' ||
    normalized === 'rog-phone-6-batman' ||
    normalized.includes('batman')
  );
}

// Extract a usable URL from either a string or an image object.
function getImageSource(image) {
  if (typeof image === 'string') return image;
  return image?.src || '';
}

// Resolve the primary product image.
function resolveVaultImage(item) {
  if (!item) return RESOLVED_BATMAN_FRONT;

  const id = String(item.id || '').trim().toLowerCase();

  if (isBatmanId(id)) {
    return RESOLVED_BATMAN_FRONT;
  }

  return (
    VAULT_IMAGE_OVERRIDES[id] ||
    getImageSource(item.heroImage) ||
    getImageSource(item.gallery?.[0]) ||
    RESOLVED_BATMAN_FRONT
  );
}

// Safe card image component with React-managed fallback state.
function VaultCardImage({ src, alt, fallbackSrc }) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (!currentSrc || failed) {
    return (
      <span
        style={{
          color: '#aaa',
          fontSize: '11px',
          letterSpacing: '2px',
        }}
      >
        IMAGE UNAVAILABLE
      </span>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

const VAULT_FILTERS = [
  { id: 'all', label: 'All 12 Drops' },
  {
    id: 'computing',
    label: 'Computing & Gaming',
    ids: [
      'razer-lamborghini',
      'rog-acrnm',
      'ps5-30th',
      'zelda-switch',
      'steam-deck-le',
    ],
  },
  {
    id: 'mobile',
    label: 'Phones & Couture',
    ids: [
      'nothing-community',
      'zflip5-margiela',
      'rog-batman',
      'oneplus-mclaren',
    ],
  },
  {
    id: 'audio-wear',
    label: 'Audio & Horology',
    ids: [
      'ferrari-h95',
      'watch-hermes',
      'sony-xm4-white',
    ],
  },
];

const vaultCss = `
  .gla-root {
    min-height: 100vh;
    background-color: #08080b;
    background-image:
      radial-gradient(ellipse 65% 40% at 15% 10%, rgba(184, 230, 0, 0.12), transparent 55%),
      radial-gradient(ellipse 60% 42% at 85% 18%, rgba(255, 90, 0, 0.14), transparent 55%),
      radial-gradient(ellipse 70% 45% at 50% 85%, rgba(0, 162, 255, 0.12), transparent 60%),
      linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 100% 100%, 34px 34px, 34px 34px;
    color: #f3f1f6;
  }

  .gla-header {
    position: sticky;
    top: 0;
    z-index: 30;
    background: rgba(9, 9, 12, 0.88);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .gla-switch {
    display: flex;
    justify-content: center;
    gap: 8px;
    padding: 7px 12px;
    background: #100d17;
    border-bottom: 1px solid #282236;
  }

  .gla-switch a {
    padding: 8px 24px;
    border: 1px solid #453c59;
    border-radius: 5px 5px 0 0;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 2px;
    color: #cfc7de;
    transition: 0.25s;
    text-decoration: none;
  }

  .gla-switch a:hover {
    color: #fff;
    border-color: #b8e600;
  }

  .gla-switch a.on {
    color: #0b0910;
    border-color: #ffd166;
    background: linear-gradient(110deg, #b8e600, #ffd166, #00d2ff);
    font-weight: 700;
  }

  .gla-bar {
    max-width: 1220px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }

  .gla-brand {
    font: 700 26px "Chakra Petch", Inter, sans-serif;
    letter-spacing: 6px;
    background: linear-gradient(90deg, #b8e600, #fff 50%, #ff7a00);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    text-decoration: none;
  }

  .gla-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 22px;
    font-size: 11px;
    letter-spacing: 2.4px;
    text-transform: uppercase;
    color: #c5bed4;
  }

  .gla-nav a {
    color: inherit;
    text-decoration: none;
  }

  .gla-nav a:hover {
    color: #fff;
  }

  .gla-hero {
    max-width: 1220px;
    margin: 0 auto;
    padding: 58px 24px 54px;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 40px;
    align-items: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.09);
  }

  .gla-code {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 5px 12px;
    border: 1px solid rgba(184, 230, 0, 0.45);
    background: rgba(184, 230, 0, 0.09);
    color: #d9f99d;
    font-family: "Chakra Petch", monospace;
    font-size: 11px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .gla-hero h1 {
    font-family: "Chakra Petch", Inter, sans-serif;
    font-weight: 700;
    font-size: clamp(38px, 6vw, 68px);
    line-height: 1.02;
    letter-spacing: -1px;
    text-transform: uppercase;
    margin: 0 0 14px;
    background: linear-gradient(105deg, #b8e600, #fff 45%, #ff7a00);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .gla-hero p {
    color: #bfb8ce;
    max-width: 520px;
    font-size: 15px;
    margin-bottom: 24px;
  }

  .gla-hero-stage {
    position: relative;
    padding: 32px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 20px;
    background: radial-gradient(circle at 50% 45%, rgba(184, 230, 0, 0.16), rgba(14, 12, 20, 0.92) 72%);
    display: grid;
    place-items: center;
  }

  .gla-hero-stage img {
    width: min(360px, 78vw);
    max-height: 310px;
    object-fit: contain;
    filter: drop-shadow(0 28px 34px rgba(0, 0, 0, 0.78));
    animation: gla-float 6s ease-in-out infinite;
  }

  @keyframes gla-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  .gla-cross {
    position: absolute;
    font-family: monospace;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.4);
    pointer-events: none;
  }

  .gla-section {
    max-width: 1220px;
    margin: 0 auto;
    padding: 46px 24px 64px;
  }

  .gla-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 28px;
  }

  .gla-chips {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .gla-chip {
    padding: 8px 16px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.03);
    color: #cfc8de;
    font: 600 11px "Chakra Petch", Inter, sans-serif;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: 0.25s;
  }

  .gla-chip.active,
  .gla-chip:hover {
    background: #b8e600;
    border-color: #b8e600;
    color: #09090b;
  }

  .gla-search {
    width: 230px;
    max-width: 100%;
    padding: 10px 12px;
    border: 1px solid rgba(255,255,255,.2);
    border-radius: 6px;
    outline: none;
    background: #15141b;
    color: white;
    font-size: 13px;
  }

  .gla-search:focus {
    border-color: #b8e600;
  }

  .gla-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .gla-card {
    display: flex;
    flex-direction: column;
    border: 1px solid color-mix(in srgb, var(--ca) 35%, transparent);
    border-radius: 16px;
    background: linear-gradient(165deg, var(--cb1), var(--cb2));
    overflow: hidden;
    position: relative;
    transition: transform 0.35s, border-color 0.35s, box-shadow 0.35s;
  }

  .gla-card:hover {
    transform: translateY(-6px);
    border-color: var(--ca);
    box-shadow: 0 24px 48px -20px color-mix(in srgb, var(--ca) 60%, transparent);
  }

  .gla-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    font-family: "Chakra Petch", monospace;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    border-bottom: 1px solid color-mix(in srgb, var(--ca) 22%, transparent);
  }

  .gla-tag {
    padding: 3px 9px;
    border-radius: 999px;
    background: var(--ca);
    color: #09090b;
    font-weight: 700;
  }

  .gla-pic {
    aspect-ratio: 4 / 3;
    padding: 20px;
    display: grid;
    place-items: center;
    background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--ca) 24%, var(--cb1)), var(--cb2) 78%);
    overflow: hidden;
  }

  .gla-pic img {
    width: 100%;
    height: 100%;
    max-height: 210px;
    object-fit: contain;
    filter: drop-shadow(0 20px 22px rgba(0, 0, 0, 0.72));
    transition: transform 0.55s;
  }

  .gla-card:hover .gla-pic img {
    transform: scale(1.06);
  }

  .gla-body {
    padding: 16px 18px 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .gla-meta {
    font-size: 11px;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: color-mix(in srgb, var(--ca) 78%, #fff);
    margin-bottom: 6px;
  }

  .gla-body h3 {
    font: 700 18px "Chakra Petch", Inter, sans-serif;
    color: #fff;
    margin: 0 0 6px;
  }

  .gla-body > a {
    text-decoration: none;
  }

  .gla-price {
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 14px;
  }

  .gla-price s {
    color: #9e96b0;
    font-size: 13px;
    margin-left: 8px;
  }

  .gla-acts {
    margin-top: auto;
    display: flex;
    gap: 8px;
  }

  .gla-btn {
    flex: 1;
    display: inline-grid;
    place-items: center;
    min-height: 40px;
    padding: 0 12px;
    border-radius: 8px;
    border: 1px solid var(--ca);
    background: var(--ca);
    color: #09090b;
    font: 700 11px "Chakra Petch", Inter, sans-serif;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    transition: 0.25s;
    text-decoration: none;
  }

  .gla-btn:hover {
    filter: brightness(1.1);
  }

  .gla-btn.ghost {
    flex: 0 0 auto;
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
    border-color: color-mix(in srgb, var(--ca) 45%, transparent);
  }

  .gla-btn.ghost:hover {
    background: var(--ca);
    color: #09090b;
  }

  .gla-empty {
    grid-column: 1 / -1;
    padding: 50px 20px;
    text-align: center;
    color: #aaa;
    border: 1px dashed #494454;
    border-radius: 12px;
  }

  .gla-footer {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    text-align: center;
    padding: 36px 18px;
    color: #9b92b0;
    font-size: 12px;
  }

  .gla-footer a {
    color: inherit;
  }

  @media (max-width: 920px) {
    .gla-hero {
      grid-template-columns: 1fr;
    }

    .gla-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 580px) {
    .gla-grid {
      grid-template-columns: 1fr;
    }

    .gla-bar {
      justify-content: center;
    }

    .gla-nav {
      justify-content: center;
      gap: 12px;
    }

    .gla-hero {
      padding-top: 35px;
    }

    .gla-search {
      width: 100%;
    }
  }
`;

function VaultPage({
  cartCount = 4,
  wishlist = [],
  onAddToCart,
  onToggleWishlist,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'G L-A | Collector Vault & Technical Showcase';
    window.scrollTo(0, 0);
  }, []);

  const acrnmDrop = VAULT_CATALOG.find(
    (p) => p.id === 'rog-acrnm'
  );

  const heroImage =
    resolveVaultImage(acrnmDrop) || rogG161Img;

  const filteredDrops = useMemo(() => {
    const filterObj = VAULT_FILTERS.find(
      (f) => f.id === activeFilter
    );

    const byCategory =
      !filterObj || filterObj.id === 'all'
        ? VAULT_CATALOG
        : VAULT_CATALOG.filter(
            (p) => filterObj.ids.includes(p.id)
          );

    const q = query.trim().toLowerCase();

    if (!q) return byCategory;

    return byCategory.filter((p) =>
      `${p.name || ''} ${p.brand || ''} ${p.colorway || ''}`
        .toLowerCase()
        .includes(q)
    );
  }, [activeFilter, query]);

  return (
    <div className="gla-root">
      <style>{vaultCss}</style>

      {/* HEADER */}
      <header className="gla-header">
        <div className="gla-switch">
          <Link to="/">G</Link>
          <Link className="on" to="/L-A">
            G L-A
          </Link>
        </div>

        <div className="gla-bar">
          <Link className="gla-brand" to="/L-A">
            G L-A // VAULT
          </Link>

          <nav className="gla-nav" aria-label="Vault navigation">
            <a href="#vault-drops">12 Vault Drops</a>

            <Link to="/product-rog-acrnm">
              ACRNM Showcase
            </Link>

            <Link to="/shop">Main G Store</Link>

            <Link to="/wishlist">
              Wishlist {wishlist.length > 0 ? `(${wishlist.length})` : ''}
            </Link>

            <Link to="/cart">
              Cart ({cartCount})
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="gla-hero">
        <div>
          <div className="gla-code">
            <span>SERIES // G L-A</span>
            <span>·</span>
            <span>12 SERIALIZED DROPS</span>
          </div>

          <h1>
            Collector Vault. Industrial Precision.
          </h1>

          <p>
            Every G L-A edition features its own custom
            color-themed hardware showcase modeled on
            tactical blueprint engineering—complete with
            CNC specs, gallery angles, and sealed collector kits.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <a
              className="gla-btn"
              href="#vault-drops"
              style={{
                background: '#b8e600',
                borderColor: '#b8e600',
              }}
            >
              Explore 12 Drops
            </a>

            <Link
              className="gla-btn ghost"
              to="/product-rog-acrnm"
            >
              Featured: ROG Flow Z13-ACRNM
            </Link>
          </div>
        </div>

        <div className="gla-hero-stage">
          <span
            className="gla-cross"
            style={{ top: 14, left: 16 }}
          >
            + RMT02 // 13.4″ CNC
          </span>

          <span
            className="gla-cross"
            style={{ bottom: 14, right: 16 }}
          >
            VAULT AUTHENTICATED +
          </span>

          <img
            src={heroImage}
            alt="ROG Flow Z13-ACRNM RMT02"
          />
        </div>
      </section>

      {/* VAULT PRODUCTS */}
      <section id="vault-drops" className="gla-section">
        <div className="gla-toolbar">
          <div
            className="gla-chips"
            role="tablist"
            aria-label="Vault categories"
          >
            {VAULT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`gla-chip ${
                  activeFilter === f.id ? 'active' : ''
                }`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <input
            className="gla-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Vault drops..."
            aria-label="Search Vault drops"
          />
        </div>

        <div className="gla-grid">
          {filteredDrops.length === 0 && (
            <div className="gla-empty">
              No collector drops found. Try another search.
            </div>
          )}

          {filteredDrops.map((item) => {
            const isSaved = wishlist.includes(item.id);
            const cardImage = resolveVaultImage(item);

            return (
              <article
                key={item.id}
                className="gla-card"
                style={{
                  '--ca': item.accent || '#b8e600',
                  '--cb1': item.bgTop || '#26232c',
                  '--cb2': item.bgBottom || '#09090d',
                }}
              >
                <div className="gla-card-top">
                  <span style={{ color: item.accent }}>
                    {item.code}
                  </span>

                  <span className="gla-tag">
                    {item.dropTag}
                  </span>
                </div>

                {/* PRODUCT IMAGE */}
                <Link
                  className="gla-pic"
                  to={`/product-${item.id}`}
                  aria-label={`View ${item.name}`}
                >
                  <VaultCardImage
                    src={cardImage}
                    alt={`${item.name} front view`}
                    fallbackSrc={rogG161Img}
                  />
                </Link>

                {/* PRODUCT DETAILS */}
                <div className="gla-body">
                  <div className="gla-meta">
                    {item.brand}
                  </div>

                  <Link to={`/product-${item.id}`}>
                    <h3>{item.name}</h3>
                  </Link>

                  <p
                    style={{
                      fontSize: '13px',
                      color: '#cfc8de',
                      marginBottom: '12px',
                    }}
                  >
                    {item.colorway}
                  </p>

                  <div className="gla-price">
                    {item.price}

                    {item.oldPrice && (
                      <s>{item.oldPrice}</s>
                    )}
                  </div>

                  {/* PRODUCT ACTIONS */}
                  <div className="gla-acts">
                    <Link
                      className="gla-btn"
                      to={`/product-${item.id}`}
                    >
                      Inspect Drop
                    </Link>

                    <button
                      type="button"
                      className="gla-btn ghost"
                      onClick={() =>
                        onAddToCart?.({
                          id: item.id,
                          baseId: item.id,
                          name: item.name,
                          price: item.price,
                          oldPrice: item.oldPrice,
                          image: cardImage,
                          meta: item.colorway,
                        })
                      }
                    >
                      + Cart
                    </button>

                    <button
                      type="button"
                      className="gla-btn ghost"
                      aria-label={`Toggle wishlist for ${item.name}`}
                      onClick={() =>
                        onToggleWishlist?.(item.id)
                      }
                    >
                      {isSaved ? '♥' : '♡'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="gla-footer">
        <div style={{ marginBottom: '10px' }}>
          <Link
            to="/gift-cards"
            style={{
              textDecoration: 'underline',
              marginRight: '16px',
            }}
          >
            Gift Cards
          </Link>

          <Link
            to="/compare"
            style={{
              textDecoration: 'underline',
              marginRight: '16px',
            }}
          >
            Compare Vault Specs
          </Link>

          <Link
            to="/shop"
            style={{ textDecoration: 'underline' }}
          >
            Back to Main G Store
          </Link>
        </div>

        © 2026 G L-A Collector Vault · Demo store. Prices are samples.
      </footer>
    </div>
  );
}

export default VaultPage;