import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../Component/ProductCard';
import { PRODUCTS } from '../data/storeData';
import { ASSET_BY_ID, resolveProductAsset } from '../data/productAssets';

const DEALS_ORDER = [
  'airpods-max',
  'apple-watch-4',
  'iphone-13-pro',
  'galaxy-s25-ultra',
  'rog-zephyrus-g16',
  'samsung-45w',
];

function DealsPage({
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  useEffect(() => {
    document.title = 'Deals | G Gadgets';
  }, []);

  const orderedDeals = DEALS_ORDER.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  const extraDeals = PRODUCTS.filter(
    (p) => p.dealOfDay && !DEALS_ORDER.includes(p.id)
  );
  const deals = [...orderedDeals, ...extraDeals];

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Deals
        </div>
        <h1>Deals of the day</h1>
        <p>Limited-time savings on flagship phones, laptops, audio and power.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="grid">
          {deals.map((product) => {
            const image = ASSET_BY_ID[product.id] || resolveProductAsset(product);
            return (
              <ProductCard
                key={product.id}
                product={{ ...product, image }}
                showDealTag
                isWishlisted={wishlist.includes(product.id)}
                isCompared={compareIds.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default DealsPage;
