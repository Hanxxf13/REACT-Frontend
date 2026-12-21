import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from '../Component/ProductImage';
import { ABOUT_VALUES } from '../data/storeData';

import homepodMiniSgImg from '../Asset/homepod-mini-sg.png';

function AboutPage() {
  useEffect(() => {
    document.title = 'About G | G Gadgets';
  }, []);

  return (
    <main>
      <div className="wrap page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / About G
        </div>
        <h1>About G</h1>
        <p>Less, but silver.</p>
      </div>

      <div className="wrap" style={{ paddingBottom: '56px' }}>
        <div className="two about-layout">
          <div className="about-copy">
            <p>
              G is a gadget store for people who like quiet design. We choose a
              short list of good products, shown plainly, in black and brushed
              metal.
            </p>
            <p>
              We stock phones, laptops, tablets, audio, wearables and
              accessories from well-known brands.
            </p>
            <Link className="btn" to="/shop">
              Explore the shop
            </Link>
          </div>

          <div className="pic about-image">
            <ProductImage
              src={homepodMiniSgImg}
              alt="HomePod mini"
              category="audio"
              style={{ padding: 0, objectFit: 'contain' }}
            />
          </div>
        </div>

        <br />

        <div className="cols about-values">
          {ABOUT_VALUES.map((item) => (
            <div className="box" key={item.title}>
              <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default AboutPage;
