import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { VAULT_CATALOG } from '../data/vaultCatalog';
import laFerrari2Img from '../Asset/la-ferrari-2.png';
import rogG161Img from '../Asset/rog-g16-1.png';

const VAULT_FALLBACK_IMAGES = {
  'ferrari-h95': laFerrari2Img,
  'rog-acrnm': rogG161Img,
};

function VaultProductPage({
  productId: productIdProp,
  cartCount = 0,
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const { slug } = useParams();
  const resolvedId = productIdProp || (slug || '').replace(/^product-/, '');

  const product = useMemo(
    () => VAULT_CATALOG.find((p) => p.id === resolvedId) || VAULT_CATALOG[0],
    [resolvedId]
  );

  const gallery = useMemo(() => {
    if (!product) return [rogG161Img];
    const primary = VAULT_FALLBACK_IMAGES[product.id] || product.heroImage;
    const list = [primary, ...(product.gallery || [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [product]);

  const [activeImg, setActiveImg] = useState(gallery[0]);

  useEffect(() => {
    setActiveImg(gallery[0]);
    window.scrollTo(0, 0);
    if (product?.name) {
      document.title = `${product.name} | G L-A Vault`;
    }
  }, [gallery, product]);

  const handleImgError = (e) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    img.src = VAULT_FALLBACK_IMAGES[product?.id] || rogG161Img;
  };

  if (!product) {
    return (
      <main className="wrap" style={{ padding: '56px 24px' }}>
        <h1>Drop not found</h1>
        <Link className="btn" to="/L-A">
          Back to Vault
        </Link>
      </main>
    );
  }

  const isSaved = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const displayImage = activeImg || gallery[0];

  return (
    <main
      className="gla-root"
      style={{
        '--ca': product.accent || '#b8e600',
        '--cb1': product.bgTop || '#16161c',
        '--cb2': product.bgBottom || '#09090c',
      }}
    >
      <div className="wrap" style={{ padding: '36px 24px 64px' }}>
        <div className="crumbs" style={{ marginBottom: '18px' }}>
          <Link to="/">Home</Link> / <Link to="/L-A">G L-A Vault</Link> /{' '}
          {product.name}
        </div>

        <div className="cols" style={{ gap: '32px', alignItems: 'start' }}>
          <div className="box" style={{ padding: '24px' }}>
            <div style={{ display: 'grid', placeItems: 'center', minHeight: '320px' }}>
              <img
                src={displayImage}
                alt={product.name}
                style={{ maxWidth: '100%', maxHeight: '320px', objectFit: 'contain' }}
                onError={handleImgError}
              />
            </div>

            {gallery.length > 1 && (
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
                {gallery.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    className="btn ghost"
                    onClick={() => setActiveImg(src)}
                    style={{
                      padding: '6px',
                      borderColor: src === displayImage ? 'var(--ca)' : undefined,
                    }}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      style={{ width: '56px', height: '56px', objectFit: 'contain' }}
                      onError={handleImgError}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="box" style={{ padding: '28px' }}>
            <div className="gla-code">
              <span>{product.code || 'VAULT EDITION'}</span>
              {product.dropTag && <span>· {product.dropTag}</span>}
            </div>
            <h1 style={{ margin: '8px 0' }}>{product.name}</h1>
            <p style={{ marginBottom: '14px' }}>
              {product.brand} · {product.colorway}
            </p>
            <div style={{ fontSize: '24px', fontWeight: 700, marginBottom: '20px' }}>
              {product.price}
              {product.oldPrice && (
                <s style={{ marginLeft: '10px', fontSize: '16px', opacity: 0.65 }}>
                  {product.oldPrice}
                </s>
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn"
                onClick={() =>
                  onAddToCart?.({
                    id: product.id,
                    baseId: product.id,
                    name: product.name,
                    price: product.price,
                    oldPrice: product.oldPrice,
                    image: displayImage,
                    meta: product.colorway,
                  })
                }
              >
                Add to cart
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => onToggleWishlist?.(product.id)}
              >
                {isSaved ? 'Saved in wishlist' : 'Add to wishlist'}
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => onToggleCompare?.(product.id)}
              >
                {isCompared ? 'In compare' : 'Compare'}
              </button>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/L-A">← Back to Vault</Link>
              <Link to="/cart">Cart ({cartCount})</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default VaultProductPage;