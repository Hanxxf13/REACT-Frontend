import React from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';

import airpods4Img from '../Asset/airpods-4.png';
import airpodsMaxSilverImg from '../Asset/airpods-max-silver.png';
import airtag1Img from '../Asset/airtag-1.png';
import apple20w1Img from '../Asset/apple-20w-1.png';
import beatsFlexBlackImg from '../Asset/beats-flex-black.png';
import belkinReal1Img from '../Asset/belkin-real-1.png';
import book4PressImg from '../Asset/book4-press.png';
import dellXpsMainImg from '../Asset/dell-xps-main.png';
import echoPlus1Img from '../Asset/echo-plus-1.png';
import homepodMiniSgImg from '../Asset/homepod-mini-sg.png';
import hpSpectreCleanImg from '../Asset/hp-spectre-clean.png';
import ipadMiniSgImg from '../Asset/ipad-mini-sg.png';
import iphone12CaseBlackImg from '../Asset/iphone12-case-black.png';
import iphone13proGraphiteImg from '../Asset/iphone13pro-graphite.png';
import magsafeBat1Img from '../Asset/magsafe-bat-1.png';
import matebookXMainImg from '../Asset/matebook-x-main.png';
import mbp14BlackImg from '../Asset/mbp14-black.png';
import mx3sGraphiteImg from '../Asset/mx3s-graphite.png';
import np2DarkImg from '../Asset/np2-dark.png';
import op13Off4Img from '../Asset/op13-off-4.png';
import rogG161Img from '../Asset/rog-g16-1.png';
import s25uPressImg from '../Asset/s25u-press.png';
import samsung45wImg from '../Asset/samsung-45w.png';
import tabs8p1Img from '../Asset/tabs8p-1.png';
import watchS41Img from '../Asset/watch-s4-1.png';
import yoga920HingeImg from '../Asset/yoga-920-hinge.png';
import zenbookDuoStudioImg from '../Asset/zenbook-duo-studio.png';

const ASSET_BY_ID = {
  'airpods-4': airpods4Img,
  'airpods-max': airpodsMaxSilverImg,
  'airtag-1': airtag1Img,
  'apple-20w': apple20w1Img,
  'beats-flex': beatsFlexBlackImg,
  'belkin-3-in-1': belkinReal1Img,
  'galaxy-book4': book4PressImg,
  'dell-xps-13': dellXpsMainImg,
  'echo-plus': echoPlus1Img,
  'homepod-mini': homepodMiniSgImg,
  'hp-spectre-x360': hpSpectreCleanImg,
  'ipad-mini': ipadMiniSgImg,
  'iphone-12-case': iphone12CaseBlackImg,
  'iphone-13-pro': iphone13proGraphiteImg,
  'magsafe-battery': magsafeBat1Img,
  'matebook-x-pro': matebookXMainImg,
  'macbook-pro-14': mbp14BlackImg,
  'mx-master-3s': mx3sGraphiteImg,
  'nothing-phone-2': np2DarkImg,
  'oneplus-13': op13Off4Img,
  'rog-zephyrus-g16': rogG161Img,
  'galaxy-s25-ultra': s25uPressImg,
  'samsung-45w': samsung45wImg,
  'galaxy-tab-s8-plus': tabs8p1Img,
  'apple-watch-4': watchS41Img,
  'yoga-920': yoga920HingeImg,
  'zenbook-duo': zenbookDuoStudioImg,
};

const ASSET_BY_KEYWORD = [
  ['airpods-max', airpodsMaxSilverImg],
  ['airpods max', airpodsMaxSilverImg],
  ['airpods', airpods4Img],
  ['airtag', airtag1Img],
  ['20w', apple20w1Img],
  ['beats', beatsFlexBlackImg],
  ['belkin', belkinReal1Img],
  ['book4', book4PressImg],
  ['book 4', book4PressImg],
  ['xps', dellXpsMainImg],
  ['echo', echoPlus1Img],
  ['homepod', homepodMiniSgImg],
  ['spectre', hpSpectreCleanImg],
  ['ipad', ipadMiniSgImg],
  ['case', iphone12CaseBlackImg],
  ['13-pro', iphone13proGraphiteImg],
  ['13 pro', iphone13proGraphiteImg],
  ['magsafe', magsafeBat1Img],
  ['matebook', matebookXMainImg],
  ['macbook', mbp14BlackImg],
  ['mbp', mbp14BlackImg],
  ['mx-master', mx3sGraphiteImg],
  ['mx master', mx3sGraphiteImg],
  ['nothing', np2DarkImg],
  ['oneplus', op13Off4Img],
  ['rog', rogG161Img],
  ['zephyrus', rogG161Img],
  ['s25', s25uPressImg],
  ['45w', samsung45wImg],
  ['tab-s8', tabs8p1Img],
  ['tab s8', tabs8p1Img],
  ['watch', watchS41Img],
  ['yoga', yoga920HingeImg],
  ['zenbook', zenbookDuoStudioImg],
];

function resolveCardImage(product) {
  if (!product) return '';
  if (ASSET_BY_ID[product.id]) return ASSET_BY_ID[product.id];

  const haystack = `${product.id || ''} ${product.name || ''} ${product.image || ''}`.toLowerCase();
  const matched = ASSET_BY_KEYWORD.find(([keyword]) => haystack.includes(keyword));
  if (matched) return matched[1];

  return product.image;
}

function ProductCard({
  product,
  showActions = true,
  showDiscount = true,
  showDealTag = false,
  imageStyleOverride,
  isWishlisted = false,
  isCompared = false,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const imgStyle = imageStyleOverride || product.imageStyle;
  const resolvedImage = resolveCardImage(product);

  return (
    <div className={`card c-${product.category}`}>
      {showDealTag && <span className="tag">DEAL</span>}

      <Link className="pic" to={`/product-${product.id}`}>
        <ProductImage
          src={resolvedImage}
          alt={product.name}
          style={imgStyle}
          category={product.category}
        />
      </Link>

      <Link className="name" to={`/product-${product.id}`}>
        {product.name}
      </Link>

      <div className="price">
        {product.price}
        {showDiscount && product.oldPrice && <s>{product.oldPrice}</s>}
        {showDiscount && product.discount && <b>{product.discount}</b>}
      </div>

      {showActions && (
        <div className="acts">
          <button
            type="button"
            className="btn"
            onClick={() => onAddToCart?.({ ...product, image: resolvedImage })}
          >
            Add to cart
          </button>
          <button
            type="button"
            className={`btn ghost ${isWishlisted ? 'wishlisted' : ''}`}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={() => onToggleWishlist?.(product.id)}
          >
            {isWishlisted ? '♥' : '♡'}
          </button>
          {onToggleCompare && (
            <button
              type="button"
              className={`btn ghost ${isCompared ? 'wishlisted' : ''}`}
              aria-label={
                isCompared
                  ? `Remove ${product.name} from compare`
                  : `Add ${product.name} to compare`
              }
              title={isCompared ? 'Remove from compare' : 'Compare'}
              onClick={() => onToggleCompare(product.id)}
            >
              {isCompared ? '✓' : '⇄'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ProductCard;
