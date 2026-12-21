import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_CATALOG_PRODUCTS } from '../data/catalogData';
import { resolveProductAsset } from '../data/productAssets';

function ComparePage({
  compareIds = [],
  onAddToCart,
  onToggleCompare,
  onToggleWishlist,
  wishlist = [],
}) {
  const [pickId, setPickId] = useState('');

  useEffect(() => {
    document.title = 'Compare Gadgets | G Gadgets';
  }, []);

  const items = compareIds
    .map((id) => ALL_CATALOG_PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const availableToAdd = ALL_CATALOG_PRODUCTS.filter(
    (p) => !compareIds.includes(p.id)
  );

  const handleAddSelected = (e) => {
    e.preventDefault();
    if (!pickId) return;
    onToggleCompare?.(pickId);
    setPickId('');
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Compare
        </div>
        <h1>Compare gadgets</h1>
        <p>Side-by-side pricing, categories, and collector editions (up to 4 items).</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <form
          onSubmit={handleAddSelected}
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '24px',
            alignItems: 'center',
          }}
        >
          <select
            value={pickId}
            onChange={(e) => setPickId(e.target.value)}
            aria-label="Choose gadget to compare"
            style={{ width: 'auto', minWidth: '260px', marginTop: 0 }}
          >
            <option value="">Add another gadget to compare…</option>
            {availableToAdd.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.price})
              </option>
            ))}
          </select>
          <button type="submit" className="btn ghost" disabled={!pickId || compareIds.length >= 4}>
            + Add to comparison
          </button>
        </form>

        {items.length === 0 ? (
          <div className="box center" style={{ padding: '44px 20px' }}>
            <h2>No gadgets selected for comparison</h2>
            <p style={{ marginTop: '8px', marginBottom: '18px' }}>
              Pick a gadget above or browse the catalog to add items.
            </p>
            <Link className="btn" to="/shop">
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th style={{ minWidth: '150px' }}>Spec</th>
                  {items.map((item) => (
                    <th key={item.id} style={{ minWidth: '210px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <Link to={`/product-${item.id}`} style={{ color: '#fff', fontWeight: 600 }}>
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => onToggleCompare?.(item.id)}
                          style={{
                            background: 'transparent',
                            border: 0,
                            color: 'var(--mute)',
                            cursor: 'pointer',
                          }}
                          aria-label={`Remove ${item.name} from compare`}
                        >
                          ✕
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Preview</td>
                  {items.map((item) => {
                    const imgSrc = resolveProductAsset(item) || item.image;
                    return (
                      <td key={item.id}>
                        <Link to={`/product-${item.id}`}>
                          <img
                            src={imgSrc}
                            alt={item.name}
                            style={{
                              width: '120px',
                              height: '120px',
                              objectFit: 'contain',
                              background: 'var(--card)',
                              padding: '8px',
                            }}
                          />
                        </Link>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td>Price</td>
                  {items.map((item) => (
                    <td key={item.id}>
                      <strong style={{ color: '#fff', fontSize: '16px' }}>{item.price}</strong>
                      {item.oldPrice && (
                        <s style={{ marginLeft: '8px', color: 'var(--mute)', fontSize: '12px' }}>
                          {item.oldPrice}
                        </s>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Savings</td>
                  {items.map((item) => (
                    <td key={item.id} style={{ color: 'var(--ok)' }}>
                      {item.discount || 'Vault Edition'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Category / Series</td>
                  {items.map((item) => (
                    <td key={item.id} style={{ textTransform: 'capitalize' }}>
                      {item.brand || item.category || 'G L-A Vault'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Highlight</td>
                  {items.map((item) => (
                    <td key={item.id}>{item.meta || item.tagline || 'Official G release'}</td>
                  ))}
                </tr>
                <tr>
                  <td>Actions</td>
                  {items.map((item) => {
                    const saved = wishlist.includes(item.id);
                    const imgSrc = resolveProductAsset(item) || item.image;
                    return (
                      <td key={item.id}>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn"
                            style={{ padding: '8px 14px', fontSize: '12px' }}
                            onClick={() =>
                              onAddToCart?.({ ...item, image: imgSrc })
                            }
                          >
                            Add to cart
                          </button>
                          <button
                            type="button"
                            className="btn ghost"
                            style={{ padding: '8px 12px', fontSize: '12px' }}
                            onClick={() => onToggleWishlist?.(item.id)}
                          >
                            {saved ? '♥ Saved' : '♡ Save'}
                          </button>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}

export default ComparePage;
