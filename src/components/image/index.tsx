'use client';

import Image, { ImageProps } from 'next/image';
import { useState, forwardRef } from 'react';

export interface ImageWithFallbackProps extends Omit<ImageProps, 'alt'> {
  alt: string;
  fallbackSrc?: string;
}

const ImageWithFallback = forwardRef<HTMLImageElement, ImageWithFallbackProps>(
  (
    {
      alt,
      src,
      fallbackSrc = '/images/open_heptagon_inc_cover.jpg',
      className,
      ...rest
    },
    ref
  ) => {
    const [imgSrc, setImgSrc] = useState(src);

    return (
      <Image
        ref={ref}
        src={imgSrc}
        alt={alt}
        onError={() => setImgSrc(fallbackSrc)}
        className={`transition-transform duration-500 ease-in-out hover:scale-110 ${className ?? ''}`}
        {...rest}
      />
    );
  }
);

ImageWithFallback.displayName = 'ImageWithFallback';

export default ImageWithFallback;
