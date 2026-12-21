import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import htmlPagesData from '../data/htmlPagesData.json';
import { ALL_CATALOG_PRODUCTS } from '../data/catalogData';
import { resolveProductAsset } from '../data/productAssets';

function normalizeHtmlRoute(href) {
  if (!href) return null;
  if (
    href.startsWith('#') ||
    href.startsWith('http') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:')
  ) {
    return null;
  }
  const [pathPart, queryPart] = href.split('?');
  const clean = pathPart.replace(/^\//, '');
  let target = null;
  if (clean === 'index.html' || clean === '') target = '/';
  else if (clean === 'categories.html') target = '/collections';
  else if (clean.endsWith('.html')) target = '/' + clean.replace(/\.html$/i, '');
  if (!target) return null;
  return queryPart ? `${target}?${queryPart}` : target;
}

function getSelectedProductVariant(container, baseProduct) {
  if (!container || !baseProduct) return baseProduct;

  const checkedColor = container.querySelector('input[name="color"]:checked');
  const checkedVariant = container.querySelector('input[name="variant"]:checked');
  const cIdx = checkedColor ? checkedColor.id.replace('c', '') : '0';
  const vIdx = checkedVariant ? checkedVariant.id.replace('v', '') : '0';

  const colorLabel = container
    .querySelector(`label[for="c${cIdx}"] .color-name`)
    ?.textContent?.trim();
  const variantTitle = container
    .querySelector(`label[for="v${vIdx}"] .variant-title`)
    ?.textContent?.trim();
  const variantPrice = container
    .querySelector(`label[for="v${vIdx}"] .variant-price`)
    ?.textContent?.trim();
  const variantOldPrice = container
    .querySelector(`label[for="v${vIdx}"] .variant-mrp s`)
    ?.textContent?.trim();

  const metaParts = [variantTitle, colorLabel].filter(Boolean);
  const variantKey =
    metaParts.length > 0 ? `${baseProduct.id}--${cIdx}-${vIdx}` : baseProduct.id;

  return {
    ...baseProduct,
    id: variantKey,
    baseId: baseProduct.id,
    name: baseProduct.name,
    price: variantPrice || baseProduct.price,
    oldPrice: variantOldPrice || baseProduct.oldPrice,
    meta: metaParts.join(' · ') || baseProduct.meta || '',
  };
}

function HtmlPage({
  slug,
  compareIds = [],
  reviews = {},
  currentUser,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onAddReview,
  showPopup,
}) {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [pinInput, setPinInput] = useState('');
  const [pinStatus, setPinStatus] = useState(null);
  const [reviewerName, setReviewerName] = useState(currentUser?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const page = htmlPagesData[slug];

  useEffect(() => {
    setPinStatus(null);
    setReviewComment('');
    window.scrollTo(0, 0);
    if (page?.title) {
      document.title = page.title;
    }
  }, [slug, page]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !page?.mainHtml) return;

    const currentId = slug?.startsWith('product-')
      ? slug.replace(/^product-/, '')
      : null;

    root.querySelectorAll('img').forEach((img) => {
      const card = img.closest('.card');
      const cardLink = card?.querySelector('a[href^="product-"]');
      const cardHref = cardLink?.getAttribute('href') || '';
      const cardId = cardHref.replace(/^product-|\.html$/g, '');
      const cardName =
        card?.querySelector('.name')?.textContent?.trim() ||
        img.getAttribute('alt') ||
        '';
      const srcAttr = img.getAttribute('src') || '';

      const nextSrc = resolveProductAsset({
        id: cardId || currentId,
        name: cardName,
        image: srcAttr,
      });
      if (nextSrc && img.getAttribute('src') !== nextSrc) {
        img.setAttribute('src', nextSrc);
      }
    });
  }, [slug, page]);

  useEffect(() => {
    if (currentUser?.name) {
      setReviewerName(currentUser.name);
    }
  }, [currentUser]);

  if (!page) {
    return null;
  }

  const isProductPage = slug.startsWith('product-');
  const currentProductId = isProductPage ? slug.replace(/^product-/, '') : null;
  const currentProduct = currentProductId
    ? ALL_CATALOG_PRODUCTS.find((p) => p.id === currentProductId)
    : null;
  const productReviews = currentProductId ? reviews[currentProductId] || [] : [];
  const isCompared = currentProductId ? compareIds.includes(currentProductId) : false;

  const handleClick = (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href) return;

    if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const card = anchor.closest('.card');
    let targetProduct = currentProduct;
    if (card) {
      const cardLink = card.querySelector('a[href^="product-"]');
      const cardHref = cardLink?.getAttribute('href') || '';
      const id = cardHref.replace(/^product-|\.html$/g, '');
      const found = ALL_CATALOG_PRODUCTS.find((p) => p.id === id);
      if (found) targetProduct = found;
    }

    if (
      targetProduct &&
      (href === 'cart.html' || href === 'wishlist.html' || href === 'checkout.html')
    ) {
      e.preventDefault();
      const cardImg = card?.querySelector('img')?.getAttribute('src');
      const resolvedBase = cardImg
        ? { ...targetProduct, image: cardImg }
        : targetProduct;
      const resolved = card
        ? resolvedBase
        : getSelectedProductVariant(containerRef.current, resolvedBase);

      if (href === 'cart.html') {
        onAddToCart?.(resolved);
      } else if (href === 'wishlist.html') {
        onToggleWishlist?.(targetProduct.id);
      } else if (href === 'checkout.html') {
        onAddToCart?.(resolved);
        navigate('/checkout');
      }
      return;
    }

    if (isProductPage && href === 'compare.html' && currentProductId) {
      e.preventDefault();
      onToggleCompare?.(currentProductId);
      return;
    }

    const route = normalizeHtmlRoute(href);
    if (route) {
      e.preventDefault();
      navigate(route);
    }
  };

  const handlePinCheck = (e) => {
    e.preventDefault();
    const cleanPin = pinInput.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleanPin)) {
      setPinStatus({
        ok: false,
        text: 'Please enter a valid 6-digit Indian PIN code (e.g., 560001).',
      });
      showPopup?.({
        type: 'error',
        title: 'Invalid PIN Code',
        message: 'Enter a valid 6-digit delivery PIN code starting with 1-9.',
      });
      return;
    }
    const metro = ['1', '4', '5', '6'].includes(cleanPin[0]);
    setPinStatus({
      ok: true,
      text: metro
        ? `Express delivery available to ${cleanPin} within 2 working days · Free shipping & COD eligible.`
        : `Standard delivery available to ${cleanPin} within 3–4 working days · Free shipping above ₹999.`,
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewerName.trim().length < 2 || reviewComment.trim().length < 5) {
      showPopup?.({
        type: 'error',
        title: 'Incomplete Review',
        message: 'Please enter your name and at least a short review comment.',
      });
      return;
    }
    onAddReview?.(currentProductId, {
      id: 'rev-' + Date.now(),
      author: reviewerName.trim(),
      rating: Number(reviewRating),
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
    setReviewComment('');
    showPopup?.({
      type: 'success',
      title: 'Review Submitted',
      message: `Thank you for reviewing ${currentProduct?.name || 'this gadget'}!`,
    });
  };

  return (
    <main ref={containerRef} onClick={handleClick}>
      {page.extraCss && <style>{page.extraCss}</style>}
      <div dangerouslySetInnerHTML={{ __html: page.mainHtml }} />

      {isProductPage && currentProduct && (
        <div className="wrap">
          <div className="pd-extras-grid">
            <div className="box">
              <h3>
                <i className="fa-solid fa-truck-fast context-icon" aria-hidden="true" />
                Check Delivery &amp; Compare
              </h3>
              <p style={{ marginBottom: '12px' }}>
                Enter your 6-digit PIN code to check delivery speed and Cash on Delivery.
              </p>
              <form className="coupon-row" onSubmit={handlePinCheck}>
                <input
                  type="text"
                  value={pinInput}
                  onChange={(e) =>
                    setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))
                  }
                  placeholder="Enter 6-digit PIN (e.g. 560001)"
                  aria-label="Delivery PIN code"
                />
                <button type="submit" className="btn ghost">
                  Check
                </button>
              </form>
              {pinStatus && (
                <p className={pinStatus.ok ? 'notice-ok' : 'notice-err'}>
                  {pinStatus.text}
                </p>
              )}

              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--line)',
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <button
                  type="button"
                  className={`btn ${isCompared ? '' : 'ghost'}`}
                  onClick={() => onToggleCompare?.(currentProductId)}
                >
                  {isCompared ? '✓ Added to Compare' : '⇄ Add to Compare'}
                </button>
                <Link className="btn ghost" to="/compare">
                  Compare ({compareIds.length})
                </Link>
              </div>
            </div>

            <div className="box">
              <h3>
                <i className="fa-solid fa-star context-icon" aria-hidden="true" />
                Customer Reviews ({productReviews.length})
              </h3>
              {productReviews.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gap: '10px',
                    marginBottom: '16px',
                    maxHeight: '190px',
                    overflowY: 'auto',
                  }}
                >
                  {productReviews.map((rev) => (
                    <div
                      key={rev.id}
                      style={{
                        padding: '10px 12px',
                        background: '#0f0f10',
                        border: '1px solid var(--line)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '12px',
                          marginBottom: '4px',
                        }}
                      >
                        <strong style={{ color: '#fff' }}>{rev.author}</strong>
                        <span style={{ color: 'var(--ok)' }}>
                          {'★'.repeat(rev.rating)}
                          {'☆'.repeat(5 - rev.rating)} · {rev.date}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: '13px' }}>{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} noValidate>
                <div className="row">
                  <label className="f">
                    Your name
                    <input
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </label>
                  <label className="f">
                    Rating
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(e.target.value)}
                    >
                      <option value={5}>5 ★ — Excellent</option>
                      <option value={4}>4 ★ — Very Good</option>
                      <option value={3}>3 ★ — Good</option>
                      <option value={2}>2 ★ — Fair</option>
                      <option value={1}>1 ★ — Poor</option>
                    </select>
                  </label>
                </div>
                <label className="f">
                  Review
                  <textarea
                    rows="2"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience with build quality, battery, and display..."
                    required
                  />
                </label>
                <button type="submit" className="btn ghost">
                  Post review
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default HtmlPage;
