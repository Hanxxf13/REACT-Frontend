import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { VAULT_CATALOG } from '../data/vaultCatalog';
import laFerrari2Img from '../Asset/la-ferrari-2.png';
import rogG161Img from '../Asset/rog-g16-1.png';

const VAULT_IMAGE_OVERRIDES = {
  'ferrari-h95': laFerrari2Img,
  'rog-acrnm': rogG161Img,
};

const VAULT_FILTERS = [
  { id: 'all', label: 'All 12 Drops' },
  {
    id: 'computing',
    label: 'Computing & Gaming',
    ids: ['razer-lamborghini', 'rog-acrnm', 'ps5-30th', 'zelda-switch', 'steam-deck-le'],
  },
  {
    id: 'mobile',
    label: 'Phones & Couture',
    ids: ['nothing-community', 'zflip5-margiela', 'rog-batman', 'oneplus-mclaren'],
  },
  {
    id: 'audio-wear',
    label: 'Audio & Horology',
    ids: ['ferrari-h95', 'watch-hermes', 'sony-xm4-white'],
  },
];

function resolveVaultImage(item) {
  return VAULT_IMAGE_OVERRIDES[item.id] || item.heroImage;
}

function VaultPage({
  cartCount = 0,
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

  const acrnmDrop = VAULT_CATALOG.find((p) => p.id === 'rog-acrnm');
  const heroImage = VAULT_IMAGE_OVERRIDES['rog-acrnm'] || acrnmDrop?.heroImage || rogG161Img;

  const filteredDrops = useMemo(() => {
    const filterObj = VAULT_FILTERS.find((f) => f.id === activeFilter);
    const byCategory =
      !filterObj || filterObj.id === 'all'
        ? VAULT_CATALOG
        : VAULT_CATALOG.filter((p) => filterObj.ids.includes(p.id));

    const q = query.trim().toLowerCase();
    if (!q) return byCategory;
    return byCategory.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.colorway.toLowerCase().includes(q)
    );
  }, [activeFilter, query]);

  const handleImgError = (fallbackSrc) => (e) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    img.src = fallbackSrc;
  };

  return (
    <div className="gla-root">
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
            <Link to="/product-rog-acrnm">ACRNM Showcase</Link>
            <Link to="/shop">Main G Store</Link>
            <Link to="/wishlist">
              Wishlist {wishlist.length > 0 ? `(${wishlist.length})` : ''}
            </Link>
            <Link to="/cart">Cart ({cartCount})</Link>
          </nav>
        </div>
      </header>

      <section className="gla-hero">
        <div>
          <div className="gla-code">
            <span>SERIES // G L-A</span>
            <span>·</span>
            <span>12 SERIALIZED DROPS</span>
          </div>
          <h1>Collector Vault. Industrial Precision.</h1>
          <p>
            Every G L-A edition features its own custom color-themed hardware showcase
            modeled on tactical blueprint engineering—complete with CNC specs, gallery
            angles, and sealed collector kits.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              className="btn"
              href="#vault-drops"
              style={{ background: '#b8e600', borderColor: '#b8e600' }}
            >
              Explore 12 Drops
            </a>
            <Link className="btn ghost" to="/product-rog-acrnm">
              Featured: ROG Flow Z13-ACRNM
            </Link>
          </div>
        </div>

        <div className="gla-hero-stage">
          <span className="gla-cross" style={{ top: 14, left: 16 }}>
            + RMT02 // 13.4″ CNC
          </span>
          <span className="gla-cross" style={{ bottom: 14, right: 16 }}>
            VAULT AUTHENTICATED +
          </span>
          <img
            src={heroImage}
            alt="ROG Flow Z13-ACRNM RMT02"
            onError={handleImgError(rogG161Img)}
          />
        </div>
      </section>

      <section id="vault-drops" className="gla-section">
        <div className="gla-toolbar">
          <div className="gla-chips" role="tablist" aria-label="Vault categories">
            {VAULT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`gla-chip ${activeFilter === f.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Vault drops..."
            aria-label="Search Vault drops"
            style={{ width: '230px', marginTop: 0, padding: '8px 12px', fontSize: '13px' }}
          />
        </div>

        <div className="gla-grid">
          {filteredDrops.map((item) => {
            const isSaved = wishlist.includes(item.id);
            const cardImage = resolveVaultImage(item);
            return (
              <article
                key={item.id}
                className="gla-card"
                style={{
                  '--ca': item.accent,
                  '--cb1': item.bgTop,
                  '--cb2': item.bgBottom,
                }}
              >
                <div className="gla-card-top">
                  <span style={{ color: item.accent }}>{item.code}</span>
                  <span className="gla-tag">{item.dropTag}</span>
                </div>

                <Link className="gla-pic" to={`/product-${item.id}`}>
                  <img
                    className={
                      typeof cardImage === 'string' && cardImage.endsWith('.jpg')
                        ? 'ed'
                        : undefined
                    }
                    src={cardImage}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImgError(rogG161Img)}
                  />
                </Link>

                <div className="gla-body">
                  <div className="gla-meta">{item.brand}</div>
                  <Link to={`/product-${item.id}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <p style={{ fontSize: '13px', color: '#cfc8de', marginBottom: '12px' }}>
                    {item.colorway}
                  </p>
                  <div className="gla-price">
                    {item.price}
                    {item.oldPrice && <s>{item.oldPrice}</s>}
                  </div>
                  <div className="gla-acts">
                    <Link className="gla-btn" to={`/product-${item.id}`}>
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
                      onClick={() => onToggleWishlist?.(item.id)}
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

      <footer className="gla-footer">
        <div style={{ marginBottom: '10px' }}>
          <Link to="/gift-cards" style={{ textDecoration: 'underline', marginRight: '16px' }}>
            Gift Cards
          </Link>
          <Link to="/compare" style={{ textDecoration: 'underline', marginRight: '16px' }}>
            Compare Vault Specs
          </Link>
          <Link to="/shop" style={{ textDecoration: 'underline' }}>
            Back to Main G Store
          </Link>
        </div>
        © 2026 G L-A Collector Vault · Demo store. Prices are samples.
      </footer>
    </div>
  );
}

export default VaultPage;