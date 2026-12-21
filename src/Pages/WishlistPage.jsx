import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../Component/ProductCard';
import { ALL_CATALOG_PRODUCTS } from '../data/catalogData';

function WishlistPage({
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  useEffect(() => {
    document.title = 'Wishlist | G Gadgets';
  }, []);

  const wishlistedProducts = ALL_CATALOG_PRODUCTS.filter((p) =>
    wishlist.includes(p.id)
  );

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Wishlist
        </div>
        <h1>Wishlist</h1>
        <p>
          {wishlistedProducts.length}{' '}
          {wishlistedProducts.length === 1 ? 'saved item' : 'saved items'}
        </p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        {wishlistedProducts.length === 0 ? (
          <div className="box center" style={{ padding: '48px 24px' }}>
            <h2>Your wishlist is empty</h2>
            <p style={{ marginTop: '8px', marginBottom: '20px' }}>
              Tap ♡ on any gadget to save it here for later.
            </p>
            <Link className="btn" to="/shop">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid">
            {wishlistedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted
                isCompared={compareIds.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default WishlistPage;
