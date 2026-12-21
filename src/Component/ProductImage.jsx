import React, { useEffect, useState } from 'react';

const CATEGORY_ICONS = {
  phones: 'fa-solid fa-mobile-screen-button',
  laptops: 'fa-solid fa-laptop',
  tablets: 'fa-solid fa-tablet-screen-button',
  audio: 'fa-solid fa-headphones',
  wearables: 'fa-solid fa-clock',
  accessories: 'fa-solid fa-plug',
};

function ProductImage({ src, alt, style, category = 'audio', className }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="img-fallback" aria-label={alt}>
        <i
          className={CATEGORY_ICONS[category] || 'fa-solid fa-microchip'}
          aria-hidden="true"
        />
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default ProductImage;
