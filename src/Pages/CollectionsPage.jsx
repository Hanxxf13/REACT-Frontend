import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from '../Component/ProductImage';
import { CATEGORIES } from '../data/storeData';
import { ASSET_BY_CATEGORY } from '../data/productAssets';

function CollectionsPage() {
  useEffect(() => {
    document.title = 'Collections | G Gadgets';
  }, []);

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Collections
        </div>
        <h1>Collections</h1>
        <p>Browse by category.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="tiles">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              className="tile"
              to={`/shop?category=${category.id}`}
            >
              <ProductImage
                src={ASSET_BY_CATEGORY[category.id] || category.image}
                alt={category.alt}
                style={category.imageStyle}
                category={category.id}
              />
              {category.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export default CollectionsPage;
