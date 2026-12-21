import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../Component/ProductCard';
import { ALL_CATALOG_PRODUCTS } from '../data/catalogData';

const POPULAR_IDS = [
  'galaxy-s25-ultra',
  'nothing-phone-2',
  'galaxy-book4',
  'mx-master-3s',
];

function SearchPage({
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    document.title = 'Search | G Gadgets';
  }, []);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? ALL_CATALOG_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          (p.brand && p.brand.toLowerCase().includes(trimmed)) ||
          (p.category && p.category.toLowerCase().includes(trimmed)) ||
          (p.meta && p.meta.toLowerCase().includes(trimmed))
      )
    : POPULAR_IDS.map((id) => ALL_CATALOG_PRODUCTS.find((p) => p.id === id)).filter(
        Boolean
      );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Search
        </div>
        <h1>Find your next gadget</h1>
        <p>Search phones, laptops, audio, wearables and accessories.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="search-panel">
          <form className="search-form" onSubmit={handleSubmit} role="search">
            <span className="search-icon" aria-hidden="true">
              &#128269;
            </span>
            <label className="search-field" style={{ display: 'contents' }}>
              <span
                style={{
                  position: 'absolute',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                  clip: 'rect(0 0 0 0)',
                }}
              >
                Search products
              </span>
              <input
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a phone, laptop or accessory"
                aria-label="Search products"
              />
            </label>
            <button className="btn" type="submit">
              Search
            </button>
          </form>

          <div className="search-suggestions" aria-label="Popular search suggestions">
            <Link to="/phones">Smartphones</Link>
            <Link to="/laptops">Laptops</Link>
            <Link to="/audio">Wireless audio</Link>
            <Link to="/wearables">Smart watches</Link>
            <Link to="/accessories">Accessories</Link>
            <Link to="/L-A">G L-A Vault</Link>
          </div>
        </div>

        <h2 style={{ marginBottom: '18px' }}>
          {trimmed
            ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for "${query.trim()}"`
            : 'Popular searches'}
        </h2>

        {results.length === 0 ? (
          <div className="box">
            <p style={{ margin: 0 }}>
              No gadgets matched "{query.trim()}". Try searching for iPhone, MacBook,
              AirPods, Ferrari, or browse{' '}
              <Link to="/shop" style={{ color: '#fff', textDecoration: 'underline' }}>
                all products
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid">
            {results.map((product) => (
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
        )}
      </div>
    </main>
  );
}

export default SearchPage;
