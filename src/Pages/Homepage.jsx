import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../Component/ProductCard';
import ProductImage from '../Component/ProductImage';
import {
  CATEGORIES,
  HOME_BENEFITS,
  PRODUCTS,
  TICKER_ITEMS,
} from '../data/storeData';
import { ASSET_BY_CATEGORY, resolveProductAsset } from '../data/productAssets';
import airpodsMaxSilverImg from '../Asset/airpods-max-silver.png';

const AIRPODS_MAX_HERO = airpodsMaxSilverImg;

const ESSENTIALS_ORDER = [
  'airpods-max',
  'apple-watch-4',
  'iphone-13-pro',
  'homepod-mini',
];

function Homepage({
  wishlist = [],
  compareIds = [],
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  showPopup,
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    document.title = 'G Gadgets | Modern Tech & Monochrome Store';
  }, []);

  const essentials = ESSENTIALS_ORDER.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);
  const newPhones = PRODUCTS.filter((p) => p.newPhone);
  const dealsOfDay = PRODUCTS.filter((p) => p.dealOfDay);
  const trending = PRODUCTS.filter((p) => p.trending);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      showPopup?.({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please enter a valid email address to join the list.',
      });
      return;
    }
    setSubscribed(true);
    setEmail('');
    showPopup?.({
      type: 'success',
      title: 'Subscribed!',
      message: `Thanks! ${clean} is now subscribed to weekly drops and offers.`,
    });
  };

  const toTransparentProduct = (product) => ({
    ...product,
    image: resolveProductAsset(product),
  });

  return (
    <main>
      <section style={{ padding: 0 }}>
        <div className="wrap hero">
          <div>
            <div className="kicker">New collection</div>
            <h1>
              Modern tech.
              <br />
              Everyday power.
            </h1>
            <p>Phones, laptops, audio and more.</p>
            <Link className="btn" to="/shop">
              Shop now
            </Link>
          </div>

          <figure className="hero-media">
            <ProductImage
              src={AIRPODS_MAX_HERO}
              alt="AirPods Max"
              category="audio"
              className="hero-real-img"
            />
          </figure>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Essentials</h2>
            <Link to="/shop">View all →</Link>
          </div>
          <div className="grid">
            {essentials.map((product) => {
              const branded = toTransparentProduct(product);
              return (
                <ProductCard
                  key={product.id}
                  product={branded}
                  showActions={false}
                  showDiscount={false}
                  imageStyleOverride={product.essentialFilter || product.imageStyle}
                />
              );
            })}
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, idx) => (
              <span key={idx}>{item}</span>
            )
          )}
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Shop by category</h2>
            <Link to="/collections">View all →</Link>
          </div>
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
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>New phones</h2>
            <Link to="/shop?category=phones">View all →</Link>
          </div>
          <div className="grid">
            {newPhones.map((product) => (
              <ProductCard
                key={product.id}
                product={toTransparentProduct(product)}
                isWishlisted={wishlist.includes(product.id)}
                isCompared={compareIds.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Deals of the day</h2>
            <Link to="/deals">View all →</Link>
          </div>
          <div className="grid">
            {dealsOfDay.map((product) => (
              <ProductCard
                key={product.id}
                product={toTransparentProduct(product)}
                showDealTag
                isWishlisted={wishlist.includes(product.id)}
                isCompared={compareIds.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Trending now</h2>
            <Link to="/shop">View all →</Link>
          </div>
          <div className="grid">
            {trending.map((product) => (
              <ProductCard
                key={product.id}
                product={toTransparentProduct(product)}
                isWishlisted={wishlist.includes(product.id)}
                isCompared={compareIds.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Why shop with G</h2>
          </div>
          <div className="cols">
            {HOME_BENEFITS.map((benefit) => (
              <div className="box" key={benefit.title}>
                <h3>
                  <i
                    className={`fa-solid ${benefit.icon} context-icon`}
                    aria-hidden="true"
                  />
                  {benefit.title}
                </h3>
                <p>{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Join the list</h2>
          </div>
          <p>New drops and offers, once a week.</p>
          <form onSubmit={handleSubscribe} noValidate style={{ maxWidth: '420px' }}>
            <label className="f">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                required
              />
            </label>
            <button type="submit" className="btn">
              Subscribe
            </button>
            {subscribed && (
              <p className="notice-ok">
                Thanks for subscribing to weekly drops and offers.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

export default Homepage;
