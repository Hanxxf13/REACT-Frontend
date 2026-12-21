import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../Component/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import { parseInrPrice } from '../data/vaultProducts';
import { resolveProductAsset } from '../data/productAssets';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

function Shoppage({
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('featured');
  const [filterText, setFilterText] = useState('');
  const activeCategory = searchParams.get('category') || 'all';

  useEffect(() => {
    document.title = 'Shop | G Gadgets';
  }, []);

  const validCategory = FILTER_OPTIONS.some((opt) => opt.id === activeCategory)
    ? activeCategory
    : 'all';

  const baseProducts =
    validCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === validCategory);

  const searchedProducts = filterText.trim()
    ? baseProducts.filter((p) =>
        p.name.toLowerCase().includes(filterText.trim().toLowerCase())
      )
    : baseProducts;

  const filteredProducts = [...searchedProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return parseInrPrice(a.price) - parseInrPrice(b.price);
    }
    if (sortBy === 'price-desc') {
      return parseInrPrice(b.price) - parseInrPrice(a.price);
    }
    if (sortBy === 'discount') {
      return (parseInt(b.discount, 10) || 0) - (parseInt(a.discount, 10) || 0);
    }
    return 0;
  });

  const handleSelectCategory = (categoryId) => {
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Shop
        </div>
        <h1>Shop</h1>
        <p>{filteredProducts.length} products. Pick a category to filter.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="shop-toolbar">
          <div className="chips" role="tablist" aria-label="Product categories">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={validCategory === option.id}
                className={`chip ${validCategory === option.id ? 'active' : ''}`}
                onClick={() => handleSelectCategory(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="shop-sort">
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter gadgets..."
              aria-label="Filter gadgets by name"
              style={{
                width: '180px',
                marginTop: 0,
                padding: '8px 12px',
                fontSize: '13px',
              }}
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="box center" style={{ padding: '40px 20px' }}>
            <p style={{ marginBottom: '14px' }}>No gadgets matched "{filterText}".</p>
            <button
              type="button"
              className="btn ghost"
              onClick={() => setFilterText('')}
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="grid" style={{ marginTop: '20px', rowGap: '34px' }}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{ ...product, image: resolveProductAsset(product) }}
                isWishlisted={wishlist.includes(product.id)}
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

export default Shoppage;
