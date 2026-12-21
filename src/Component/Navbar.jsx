import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CATEGORIES } from '../data/storeData';

const navbarCss = `
  .g-header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: rgba(12, 12, 12, 0.92);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
    animation: drop 0.5s ease both;
  }
  .g-switch {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    gap: 0;
    padding: 7px 12px 0;
    background: #141415;
    border-bottom: 1px solid var(--line);
  }
  .g-switch a,
  .g-switch span {
    padding: 7px 24px;
    border: 1px solid #3a3a3d;
    border-bottom: 0;
    border-radius: 4px 4px 0 0;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 2px;
    color: var(--silver);
    transition: 0.3s;
  }
  .g-switch a + a {
    margin-left: -1px;
  }
  .g-switch a:hover {
    color: #fff;
  }
  .g-switch .on {
    background: var(--silver);
    border-color: var(--silver);
    color: #111;
    position: relative;
    z-index: 1;
  }
  .g-bar {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    height: 64px;
    gap: 20px;
  }
  .g-bar .logo {
    justify-self: start;
  }
  .g-nav {
    display: flex;
    justify-content: center;
    gap: 30px;
  }
  .g-nav a {
    color: var(--mute);
    position: relative;
    transition: color 0.3s;
    white-space: nowrap;
  }
  .g-nav a:after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -4px;
    height: 1px;
    width: 100%;
    background: var(--silver);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.35s;
  }
  .g-nav a:hover,
  .g-nav a.on {
    color: #fff;
  }
  .g-nav a:hover:after,
  .g-nav a.on:after {
    transform: scaleX(1);
  }
  .g-tools {
    display: flex;
    justify-self: end;
    gap: 18px;
    align-items: center;
    white-space: nowrap;
  }
  .g-tools a:hover {
    color: var(--silver);
  }
  .g-burger {
    display: none;
    background: transparent;
    border: 0;
    color: var(--text);
    cursor: pointer;
    font-size: 22px;
    padding: 0;
  }
  .g-sub {
    border-top: 1px solid var(--line);
    font-size: 13px;
  }
  .g-sub .wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: clamp(14px, 2vw, 26px);
    overflow-x: auto;
    padding-top: 9px;
    padding-bottom: 9px;
    white-space: nowrap;
    scrollbar-width: none;
  }
  .g-sub .wrap::-webkit-scrollbar {
    display: none;
  }
  .g-sub a {
    position: relative;
    color: var(--mute);
    transition: color 0.3s;
  }
  .g-sub a:after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -3px;
    height: 1px;
    width: 100%;
    background: var(--silver);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.35s;
  }
  .g-sub a:hover,
  .g-sub a.on {
    color: #fff;
  }
  .g-sub a:hover:after,
  .g-sub a.on:after {
    transform: scaleX(1);
  }
  @media (max-width: 900px) {
    .g-sub .wrap {
      justify-content: flex-start;
    }
    .g-bar {
      display: flex;
      justify-content: space-between;
      position: relative;
      gap: 10px;
    }
    .g-burger {
      display: block;
      order: -1;
    }
    .g-bar .logo {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      width: auto;
      margin: 0;
      font-size: 26px;
      text-align: center;
    }
    .g-nav {
      position: absolute;
      top: 64px;
      left: 0;
      right: 0;
      background: var(--bg);
      flex-direction: column;
      justify-content: flex-start;
      gap: 14px;
      padding: 0 18px;
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.4s, padding 0.4s;
    }
    .g-nav.open {
      max-height: 260px;
      padding: 18px;
      border-bottom: 1px solid var(--line);
    }
    .g-tools {
      gap: 10px;
      font-size: 12px;
      white-space: nowrap;
      flex-shrink: 0;
    }
  }
  @media (max-width: 520px) {
    .g-tools {
      gap: 7px;
      font-size: 11.5px;
    }
    .g-bar .logo {
      font-size: 24px;
    }
  }
`;

function Navbar({
  cartCount = 0,
  wishlistCount = 0,
  compareCount = 0,
  currentUser = null,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const getNavClass = ({ isActive }) => (isActive ? 'on' : undefined);
  const firstName = currentUser?.name?.split(' ')[0];

  return (
    <header className="g-header">
      <style>{navbarCss}</style>

      <div className="g-switch">
        <Link className="on" to="/" onClick={closeMenu}>
          G
        </Link>
        <Link to="/L-A" onClick={closeMenu}>
          G L-A
        </Link>
      </div>

      <div className="wrap g-bar">
        <Link className="logo" to="/" aria-label="G home" onClick={closeMenu}>
          G
        </Link>

        <button
          type="button"
          className="g-burger"
          aria-expanded={menuOpen}
          aria-label="Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav
          className={`g-nav ${menuOpen ? 'open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end className={getNavClass} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/shop" className={getNavClass} onClick={closeMenu}>
            Shop
          </NavLink>
          <NavLink to="/collections" className={getNavClass} onClick={closeMenu}>
            Collections
          </NavLink>
          <NavLink to="/about" className={getNavClass} onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/deals" className={getNavClass} onClick={closeMenu}>
            Deals
          </NavLink>
          <NavLink to="/contact" className={getNavClass} onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>

        <div className="g-tools">
          <Link to="/search" onClick={closeMenu} aria-label="Search products">
            Search
          </Link>
          <Link to="/wishlist" onClick={closeMenu} aria-label="Wishlist count">
            ♡ {wishlistCount > 0 ? `(${wishlistCount})` : ''}
          </Link>
          {currentUser ? (
            <Link to="/account" onClick={closeMenu} aria-label="My account">
              Hi, {firstName}
            </Link>
          ) : (
            <Link to="/login" onClick={closeMenu}>
              Login
            </Link>
          )}
          <Link to="/cart" onClick={closeMenu}>
            Cart ({cartCount})
          </Link>
        </div>
      </div>

      <div className="g-sub">
        <div className="wrap" role="navigation" aria-label="Category menubar">
          {CATEGORIES.map((category) => (
            <NavLink
              key={category.id}
              to={`/${category.id}`}
              className={getNavClass}
              onClick={closeMenu}
            >
              {category.label}
            </NavLink>
          ))}
          <NavLink to="/brands" className={getNavClass} onClick={closeMenu}>
            Brands
          </NavLink>
          <NavLink to="/compare" className={getNavClass} onClick={closeMenu}>
            Compare {compareCount > 0 ? `(${compareCount})` : ''}
          </NavLink>
          <NavLink to="/track-order" className={getNavClass} onClick={closeMenu}>
            Track order
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
