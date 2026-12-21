import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { VAULT_CATALOG } from '../data/vaultCatalog';

import laFerrari2Img from '../Asset/la-ferrari-2.png';
import rogG161Img from '../Asset/rog-g16-1.png';

// Batman Edition images (change .jpg to .png if the file in src/Asset is .png)
import batmanFront from '../Asset/01_Front_View.jpg';
import batmanBack from '../Asset/02_Back_View.png';
import batmanDisplay from '../Asset/04_Front_View_Display_On.png';
import batmanBox from '../Asset/05_Box_Contents.png';

const VAULT_IMAGE_OVERRIDES = {
  'ferrari-h95': laFerrari2Img,
  'rog-acrnm': rogG161Img,
  'rog-batman': batmanFront,
  'rog-phone-6-batman': batmanFront,
};

const BATMAN_GALLERY = [
  {
    src: batmanFront,
    label: 'Front View',
    editorial: false,
  },
  {
    src: batmanBack,
    label: 'Back View',
    editorial: false,
  },
  {
    src: batmanDisplay,
    label: 'Display On',
    editorial: false,
  },
  {
    src: batmanBox,
    label: 'Box Contents',
    editorial: false,
  },
];

function isBatmanId(id) {
  const normalized = String(id || '').trim().toLowerCase();
  return (
    normalized === 'rog-batman' ||
    normalized === 'rog-phone-6-batman' ||
    normalized.includes('batman')
  );
}

function getImageSource(image) {
  if (typeof image === 'string') return image;
  return image?.src || '';
}

function resolveVaultImage(product) {
  if (!product) return '';

  const id = String(product.id || '').trim().toLowerCase();

  if (isBatmanId(id)) {
    return batmanFront;
  }

  return (
    VAULT_IMAGE_OVERRIDES[id] ||
    getImageSource(product.heroImage) ||
    getImageSource(product.gallery?.[0]) ||
    ''
  );
}

const productCss = `
  .vpd-root {
    min-height: 100vh;
    background: #09090d;
    color: #f5f3f8;
    font-family: Inter, Arial, sans-serif;
    overflow: hidden;
  }

  .vpd-root * {
    box-sizing: border-box;
  }

  .vpd-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(9,9,13,.94);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(255,255,255,.1);
  }

  .vpd-switch {
    display: flex;
    justify-content: center;
    gap: 10px;
    padding: 8px;
    background: #100e16;
    border-bottom: 1px solid #282236;
  }

  .vpd-switch a {
    padding: 7px 22px;
    border: 1px solid #51465f;
    color: #c9c2d5;
    text-decoration: none;
    font-size: 11px;
    letter-spacing: 2px;
  }

  .vpd-switch a.active {
    background: linear-gradient(100deg,#b8e600,#fff,#ff7a00);
    color: #09090b;
    border-color: transparent;
    font-weight: 800;
  }

  .vpd-nav {
    max-width: 1250px;
    margin: auto;
    padding: 15px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 18px;
  }

  .vpd-logo {
    font-size: 23px;
    font-weight: 800;
    letter-spacing: 5px;
    background: linear-gradient(90deg,#b8e600,#fff,#ff7a00);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    text-decoration: none;
  }

  .vpd-nav-links {
    display: flex;
    gap: 22px;
    flex-wrap: wrap;
  }

  .vpd-nav-links a {
    color: #c5bed1;
    font-size: 11px;
    letter-spacing: 1.5px;
    text-decoration: none;
    text-transform: uppercase;
  }

  .vpd-nav-links a:hover {
    color: #fff;
  }

  .vpd-breadcrumb {
    max-width: 1250px;
    margin: auto;
    padding: 22px 24px 10px;
    color: #898397;
    font-size: 12px;
  }

  .vpd-breadcrumb a {
    color: #c3bdce;
    text-decoration: none;
  }

  .vpd-breadcrumb span {
    margin: 0 9px;
    color: #55505f;
  }

  .vpd-main {
    max-width: 1250px;
    margin: auto;
    padding: 22px 24px 70px;
  }

  .vpd-product-grid {
    display: grid;
    grid-template-columns: minmax(0,1.05fr) minmax(0,.95fr);
    gap: 48px;
    align-items: start;
  }

  .vpd-gallery {
    position: sticky;
    top: 115px;
    min-width: 0;
  }

  .vpd-main-image {
    min-height: 480px;
    position: relative;
    display: grid;
    place-items: center;
    padding: 28px;
    overflow: hidden;
    border: 1px solid color-mix(in srgb,var(--accent) 35%,transparent);
    border-radius: 16px;
    background:
      radial-gradient(circle at 50% 45%,
        color-mix(in srgb,var(--accent) 20%,#22202a),
        #101015 72%);
  }

  .vpd-main-image img {
    display: block;
    width: 100%;
    height: 420px;
    object-fit: contain;
    filter: drop-shadow(0 25px 35px rgba(0,0,0,.7));
    transition: opacity .25s ease, transform .4s ease;
  }

  .vpd-main-image:hover img {
    transform: scale(1.025);
  }

  .vpd-image-label {
    position: absolute;
    top: 16px;
    left: 16px;
    padding: 7px 11px;
    background: rgba(0,0,0,.5);
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 4px;
    color: #ddd;
    font: 10px monospace;
    letter-spacing: 1.5px;
  }

  .vpd-image-number {
    position: absolute;
    bottom: 16px;
    right: 16px;
    color: rgba(255,255,255,.55);
    font: 11px monospace;
  }

  .vpd-thumbnails {
    display: grid;
    grid-template-columns: repeat(4,minmax(0,1fr));
    gap: 10px;
    margin-top: 14px;
  }

  .vpd-thumb-wrapper {
    min-width: 0;
  }

  .vpd-thumb {
    width: 100%;
    aspect-ratio: 1;
    min-width: 0;
    padding: 7px;
    border: 1px solid rgba(255,255,255,.13);
    border-radius: 9px;
    background: #15141b;
    cursor: pointer;
    overflow: hidden;
    transition: .25s;
  }

  .vpd-thumb.active,
  .vpd-thumb:hover {
    border-color: var(--accent);
    background: color-mix(in srgb,var(--accent) 12%,#15141b);
  }

  .vpd-thumb img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: contain;
  }

  .vpd-thumb-label {
    margin-top: 7px;
    color: #aaa3b5;
    font-size: 10px;
    text-align: center;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .vpd-info {
    min-width: 0;
    padding-top: 5px;
  }

  .vpd-code {
    display: inline-flex;
    padding: 7px 12px;
    background: color-mix(in srgb,var(--accent) 12%,transparent);
    border: 1px solid color-mix(in srgb,var(--accent) 50%,transparent);
    color: var(--accent);
    font: 11px monospace;
    letter-spacing: 2px;
    margin-bottom: 18px;
  }

  .vpd-brand {
    color: #aaa2b7;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .vpd-title {
    margin: 0 0 16px;
    color: #fff;
    font-family: "Chakra Petch",Inter,sans-serif;
    font-size: clamp(30px,4vw,45px);
    line-height: 1.1;
    font-weight: 800;
  }

  .vpd-tagline {
    color: #bdb6ca;
    font-size: 15px;
    line-height: 1.8;
    margin-bottom: 20px;
  }

  .vpd-colorway {
    display: inline-block;
    color: #e4e0ec;
    font-size: 12px;
    padding: 9px 13px;
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 5px;
    margin-bottom: 24px;
  }

  .vpd-price-box {
    padding: 22px;
    margin-bottom: 22px;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 12px;
    background: rgba(255,255,255,.035);
  }

  .vpd-price {
    font-size: 30px;
    font-weight: 800;
    color: #fff;
  }

  .vpd-old-price {
    color: #898294;
    font-size: 15px;
    margin-left: 12px;
  }

  .vpd-discount {
    display: inline-block;
    margin-left: 12px;
    padding: 5px 9px;
    color: #b8e600;
    background: rgba(184,230,0,.1);
    font-size: 11px;
    border-radius: 4px;
  }

  .vpd-rating {
    margin-top: 12px;
    color: #d5cbb1;
    font-size: 12px;
  }

  .vpd-actions {
    display: flex;
    gap: 10px;
    margin-bottom: 25px;
  }

  .vpd-btn {
    min-height: 48px;
    padding: 0 20px;
    border: 1px solid var(--accent);
    border-radius: 7px;
    background: var(--accent);
    color: #09090b;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: .25s;
  }

  .vpd-btn:hover {
    filter: brightness(1.12);
    transform: translateY(-2px);
  }

  .vpd-btn.secondary {
    background: transparent;
    color: #fff;
    border-color: rgba(255,255,255,.2);
  }

  .vpd-serial {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 25px;
  }

  .vpd-serial-card {
    padding: 14px;
    border: 1px solid rgba(255,255,255,.1);
    border-radius: 8px;
    background: rgba(255,255,255,.025);
  }

  .vpd-serial-card small {
    display: block;
    color: #8d8799;
    font-size: 10px;
    letter-spacing: 1.3px;
    margin-bottom: 7px;
  }

  .vpd-serial-card strong {
    color: #eee;
    font-size: 13px;
  }

  .vpd-section {
    margin-top: 70px;
    padding-top: 35px;
    border-top: 1px solid rgba(255,255,255,.1);
  }

  .vpd-section-heading {
    margin-bottom: 25px;
  }

  .vpd-section-heading small {
    color: var(--accent);
    font: 11px monospace;
    letter-spacing: 2px;
  }

  .vpd-section-heading h2 {
    margin: 8px 0 0;
    color: #fff;
    font: 700 clamp(24px,3vw,34px) "Chakra Petch",Inter,sans-serif;
  }

  .vpd-chapters {
    display: grid;
    grid-template-columns: repeat(3,minmax(0,1fr));
    gap: 18px;
  }

  .vpd-chapter {
    padding: 22px;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 12px;
    background: linear-gradient(150deg,#1b1922,#0e0d12);
  }

  .vpd-chapter-index {
    color: var(--accent);
    font: 12px monospace;
    letter-spacing: 2px;
  }

  .vpd-chapter-kicker {
    color: #aaa2b5;
    margin-top: 15px;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  .vpd-chapter h3 {
    color: #fff;
    font-size: 18px;
    line-height: 1.35;
    margin: 9px 0 12px;
  }

  .vpd-chapter p {
    color: #b5aec1;
    font-size: 13px;
    line-height: 1.8;
  }

  .vpd-metric {
    padding-top: 15px;
    margin-top: 18px;
    border-top: 1px solid rgba(255,255,255,.1);
  }

  .vpd-metric small {
    display: block;
    color: #8d8799;
    font-size: 10px;
    margin-bottom: 7px;
  }

  .vpd-metric strong {
    color: var(--accent);
    font-size: 13px;
  }

  .vpd-spec-kit {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .vpd-spec-table {
    width: 100%;
    border-collapse: collapse;
  }

  .vpd-spec-table td {
    padding: 14px 10px;
    border-bottom: 1px solid rgba(255,255,255,.09);
    font-size: 13px;
    line-height: 1.5;
    vertical-align: top;
  }

  .vpd-spec-table td:first-child {
    width: 35%;
    color: #aaa2b5;
  }

  .vpd-spec-table td:last-child {
    color: #eee;
  }

  .vpd-kit {
    padding: 22px;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 12px;
    background: #14131a;
  }

  .vpd-kit ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .vpd-kit li {
    display: flex;
    gap: 12px;
    padding: 13px 0;
    border-bottom: 1px solid rgba(255,255,255,.08);
    color: #d4cedd;
    font-size: 13px;
    line-height: 1.5;
  }

  .vpd-kit li:last-child {
    border-bottom: 0;
  }

  .vpd-kit li::before {
    content: "+";
    color: var(--accent);
    font-weight: 900;
  }

  .vpd-ticker {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .vpd-ticker span {
    padding: 10px 13px;
    border: 1px solid rgba(255,255,255,.13);
    border-radius: 5px;
    color: #c9c2d3;
    font: 10px monospace;
    letter-spacing: 1.2px;
  }

  .vpd-footer {
    padding: 35px 20px;
    text-align: center;
    color: #898294;
    font-size: 12px;
    border-top: 1px solid rgba(255,255,255,.1);
  }

  .vpd-footer a {
    color: #c9c2d3;
    text-decoration: none;
  }

  .vpd-not-found {
    max-width: 700px;
    margin: 100px auto;
    padding: 30px;
    text-align: center;
  }

  .vpd-not-found h1 {
    font-size: 32px;
  }

  .vpd-not-found a {
    color: #b8e600;
  }

  .vpd-image-missing {
    min-height: 300px;
    width: 100%;
    display: grid;
    place-items: center;
    color: #aaa;
    font: 12px monospace;
    letter-spacing: 2px;
  }

  @media(max-width:900px) {
    .vpd-product-grid {
      grid-template-columns: 1fr;
      gap: 35px;
    }

    .vpd-gallery {
      position: static;
    }

    .vpd-chapters {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media(max-width:600px) {
    .vpd-nav {
      justify-content: center;
      flex-wrap: wrap;
    }

    .vpd-nav-links {
      justify-content: center;
      gap: 12px;
    }

    .vpd-main {
      padding: 15px 14px 45px;
    }

    .vpd-main-image {
      min-height: 320px;
      padding: 15px;
    }

    .vpd-main-image img {
      height: 290px;
    }

    .vpd-thumbnails {
      grid-template-columns: repeat(4,minmax(0,1fr));
    }

    .vpd-title {
      font-size: 32px;
    }

    .vpd-actions {
      flex-wrap: wrap;
    }

    .vpd-btn {
      flex: 1;
    }

    .vpd-chapters {
      grid-template-columns: 1fr;
    }

    .vpd-spec-kit {
      grid-template-columns: 1fr;
    }

    .vpd-serial {
      grid-template-columns: 1fr 1fr;
    }
  }
`;

function VaultProductPage({
  onAddToCart,
  onToggleWishlist,
  wishlist = [],
  cartCount = 4,
}) {
  const params = useParams();

  const routeId =
    params.productId ||
    params.id ||
    params.slug ||
    window.location.pathname
      .split('/')
      .pop()
      .replace(/^product-/, '');

  const product = VAULT_CATALOG.find(
    (item) => item.id === routeId
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (product) {
      document.title = `${product.name} | G L-A Vault`;
    }
  }, [product]);

  // PRODUCT IMAGE GALLERY
  const gallery = useMemo(() => {
    if (!product) return [];

    const id = String(product.id || '').trim().toLowerCase();

    // Dedicated four-image gallery for ROG Batman Edition.
    if (isBatmanId(id)) {
      return BATMAN_GALLERY;
    }

    const primary = resolveVaultImage(product);

    const extraImages = (product.gallery || [])
      .map((image) => {
        if (typeof image === 'string') {
          return {
            src: image,
            label: 'Product Gallery',
            editorial: false,
          };
        }

        return {
          src: image?.src || '',
          label: image?.label || 'Product Gallery',
          editorial: Boolean(image?.editorial),
        };
      })
      .filter((image) => image.src);

    const combined = [
      ...(primary
        ? [{
            src: primary,
            label: 'Main Product View',
            editorial: false,
          }]
        : []),
      ...extraImages,
    ];

    // Remove duplicate image URLs.
    return combined.filter(
      (image, index, self) =>
        self.findIndex((other) => other.src === image.src) === index
    );
  }, [product]);

  useEffect(() => {
    setSelectedIndex(0);
    setImageFailed(false);
  }, [product?.id]);

  const selectedImage = gallery[selectedIndex];

  const isSaved = product
    ? wishlist.includes(product.id)
    : false;

  if (!product) {
    return (
      <div className="vpd-root">
        <style>{productCss}</style>

        <div className="vpd-not-found">
          <h1>Product Not Found</h1>
          <p>This Vault product could not be found.</p>
          <Link to="/L-A">
            Return to Collector Vault
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!onAddToCart) return;

    onAddToCart({
      id: product.id,
      baseId: product.id,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      image: selectedImage?.src || resolveVaultImage(product),
      meta: product.colorway,
    });
  };

  const handleWishlist = () => {
    onToggleWishlist?.(product.id);
  };

  return (
    <div
      className="vpd-root"
      style={{
        '--accent': product.accent || '#b8e600',
      }}
    >
      <style>{productCss}</style>

      <header className="vpd-header">
        <div className="vpd-switch">
          <Link to="/">G</Link>
          <Link className="active" to="/L-A">
            G L-A
          </Link>
        </div>

        <div className="vpd-nav">
          <Link className="vpd-logo" to="/L-A">
            G L-A // VAULT
          </Link>

          <nav className="vpd-nav-links">
            <Link to="/L-A">Collector Vault</Link>
            <Link to="/shop">Main Store</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Cart ({cartCount})</Link>
          </nav>
        </div>
      </header>

      <div className="vpd-breadcrumb">
        <Link to="/">G Home</Link>
        <span>/</span>
        <Link to="/L-A">Collector Vault</Link>
        <span>/</span>
        {product.name}
      </div>

      <main className="vpd-main">
        <div className="vpd-product-grid">

          {/* PRODUCT IMAGE GALLERY */}
          <section className="vpd-gallery">
            <div className="vpd-main-image">
              <div className="vpd-image-label">
                {product.code || 'G L-A // VAULT'}
              </div>

              {selectedImage && !imageFailed ? (
                <img
                  key={selectedImage.src}
                  src={selectedImage.src}
                  alt={`${product.name} - ${selectedImage.label}`}
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="vpd-image-missing">
                  PRODUCT IMAGE UNAVAILABLE
                </div>
              )}

              <div className="vpd-image-number">
                VIEW {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(gallery.length).padStart(2, '0')}
              </div>
            </div>

            {/* SELECTABLE IMAGE THUMBNAILS */}
            {gallery.length > 0 && (
              <div className="vpd-thumbnails">
                {gallery.map((image, index) => (
                  <div
                    className="vpd-thumb-wrapper"
                    key={`${image.src}-${index}`}
                  >
                    <button
                      type="button"
                      className={`vpd-thumb ${
                        selectedIndex === index ? 'active' : ''
                      }`}
                      onClick={() => {
                        setSelectedIndex(index);
                        setImageFailed(false);
                      }}
                      aria-label={`View ${image.label}`}
                      aria-pressed={selectedIndex === index}
                    >
                      <img
                        src={image.src}
                        alt={`${product.name} - ${image.label}`}
                        onError={(event) => {
                          event.currentTarget.style.opacity = '0.2';
                        }}
                      />
                    </button>

                    <div className="vpd-thumb-label">
                      {image.label}
                      {image.editorial ? ' · EDITORIAL' : ''}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* PRODUCT INFORMATION */}
          <section className="vpd-info">
            <div className="vpd-code">
              {product.code || 'VAULT EDITION'}
            </div>

            <div className="vpd-brand">
              {product.brand}
            </div>

            <h1 className="vpd-title">
              {product.name}
            </h1>

            <p className="vpd-tagline">
              {product.tagline}
            </p>

            <div className="vpd-colorway">
              COLORWAY // {product.colorway}
            </div>

            <div className="vpd-price-box">
              <div>
                <span className="vpd-price">
                  {product.price}
                </span>

                {product.oldPrice && (
                  <s className="vpd-old-price">
                    {product.oldPrice}
                  </s>
                )}

                {product.discount && (
                  <span className="vpd-discount">
                    {product.discount}
                  </span>
                )}
              </div>

              <div className="vpd-rating">
                {product.rating || ''}
                {product.ratingsCount
                  ? ` · ${product.ratingsCount}`
                  : ''}
              </div>
            </div>

            <div className="vpd-actions">
              <button
                type="button"
                className="vpd-btn"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>

              <button
                type="button"
                className="vpd-btn secondary"
                onClick={handleWishlist}
              >
                {isSaved ? '♥ Saved' : '♡ Wishlist'}
              </button>
            </div>

            <div className="vpd-serial">
              <div className="vpd-serial-card">
                <small>COLLECTOR EDITION</small>
                <strong>
                  {product.dropTag || 'Limited Edition'}
                </strong>
              </div>

              <div className="vpd-serial-card">
                <small>PRODUCT CATEGORY</small>
                <strong>
                  {product.category || 'Collector Tech'}
                </strong>
              </div>
            </div>
          </section>
        </div>

        {/* PRODUCT TICKER */}
        {product.ticker?.length > 0 && (
          <section className="vpd-section">
            <div className="vpd-section-heading">
              <small>TECHNICAL IDENTIFIERS // 01</small>
              <h2>Collector Highlights</h2>
            </div>

            <div className="vpd-ticker">
              {product.ticker.map((item, index) => (
                <span key={`${item}-${index}`}>
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* PRODUCT CHAPTERS */}
        {product.chapters?.length > 0 && (
          <section className="vpd-section">
            <div className="vpd-section-heading">
              <small>DESIGN ARCHITECTURE // 02</small>
              <h2>Inside the Edition</h2>
            </div>

            <div className="vpd-chapters">
              {product.chapters.map((chapter, index) => (
                <article
                  className="vpd-chapter"
                  key={chapter.index || index}
                >
                  <div className="vpd-chapter-index">
                    CHAPTER // {chapter.index || String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="vpd-chapter-kicker">
                    {chapter.kicker}
                  </div>

                  <h3>{chapter.title}</h3>

                  <p>{chapter.body}</p>

                  {(chapter.metricLabel || chapter.metricValue) && (
                    <div className="vpd-metric">
                      <small>{chapter.metricLabel}</small>
                      <strong>{chapter.metricValue}</strong>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* TECHNICAL SPECIFICATIONS AND BOX CONTENTS */}
        <section className="vpd-section">
          <div className="vpd-spec-kit">
            {product.specs?.length > 0 && (
              <div>
                <div className="vpd-section-heading">
                  <small>ENGINEERING DATA // 03</small>
                  <h2>Technical Specifications</h2>
                </div>

                <table className="vpd-spec-table">
                  <tbody>
                    {product.specs.map((spec, index) => (
                      <tr key={`${spec.k}-${index}`}>
                        <td>{spec.k}</td>
                        <td>{spec.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {product.boxKit?.length > 0 && (
              <div>
                <div className="vpd-section-heading">
                  <small>COLLECTOR PACKAGE // 04</small>
                  <h2>Inside the Box</h2>
                </div>

                <div className="vpd-kit">
                  <ul>
                    {product.boxKit.map((item, index) => (
                      <li key={`${item}-${index}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* BACK TO VAULT */}
        <section className="vpd-section">
          <div className="vpd-section-heading">
            <small>CONTINUE EXPLORING // 05</small>
            <h2>Discover More Collector Drops</h2>
          </div>

          <Link className="vpd-btn" to="/L-A">
            Back to Collector Vault
          </Link>
        </section>
      </main>

      <footer className="vpd-footer">
        <Link to="/L-A">G L-A Collector Vault</Link>
        {' · '}
        <Link to="/shop">Main G Store</Link>
        <p>© 2026 G · Collector Edition Showcase</p>
      </footer>
    </div>
  );
}

export default VaultProductPage;