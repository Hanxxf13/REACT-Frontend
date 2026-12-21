import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../Component/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import { parseInrPrice } from '../data/vaultProducts';

function CategoryPage({
  categoryId,
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const [sortBy, setSortBy] = useState('featured');
  const category = CATEGORIES.find((c) => c.id === categoryId) || {
    id: categoryId,
    label: categoryId,
  };
  const products = PRODUCTS.filter((p) => p.category === categoryId);

  const sorted = [...products].sort((a, b) => {
    if (sortBy === 'price-asc') return parseInrPrice(a.price) - parseInrPrice(b.price);
    if (sortBy === 'price-desc') return parseInrPrice(b.price) - parseInrPrice(a.price);
    if (sortBy === 'discount') {
      return (parseInt(b.discount, 10) || 0) - (parseInt(a.discount, 10) || 0);
    }
    return 0;
  });

  useEffect(() => {
    document.title = `${category.label} | G Gadgets`;
  }, [category.label]);

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / {category.label}
        </div>
        <h1>{category.label}</h1>
        <p>
          {sorted.length} {sorted.length === 1 ? 'product' : 'products'}
        </p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="shop-toolbar">
          <div style={{ color: 'var(--mute)', fontSize: '13px' }}>
            Category: <strong style={{ color: '#fff' }}>{category.label}</strong>
          </div>
          <div className="shop-sort">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort category products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        <div className="grid">
          {sorted.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              isCompared={compareIds.includes(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default CategoryPage;
