import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fcols">
          <div>
            <Link className="logo" to="/">
              G
            </Link>
            <p>Gadgets in black and brushed metal.</p>
          </div>

          <div>
            <h3>Shop</h3>
            <Link to="/shop">All products</Link>
            <Link to="/deals">Deals</Link>
            <Link to="/brands">Brands</Link>
            <Link to="/gift-cards">Gift cards</Link>
            <Link to="/stores">Store locator</Link>
          </div>

          <div>
            <h3>Help</h3>
            <Link to="/help">Help centre</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/shipping">Shipping</Link>
            <Link to="/returns">Returns & refunds</Link>
            <Link to="/warranty">Warranty</Link>
            <Link to="/contact">Contact us</Link>
          </div>

          <div>
            <h3>Company</h3>
            <Link to="/about">About us</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/blog">Journal</Link>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
            <Link to="/credits">Photo credits</Link>
          </div>
        </div>

        <div className="legal">
          <span>© 2026 G</span>
          <span>
            Demo store. Prices are samples. Brand names belong to their owners.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
