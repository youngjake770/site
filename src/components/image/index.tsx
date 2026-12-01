'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useEffect, forwardRef } from 'react';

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

    useEffect(() => {
      setImgSrc(src);
    }, [src]);

    return (
      <Image
        ref={ref}
        src={imgSrc}
        alt={alt}
        onError={() => setImgSrc(fallbackSrc)}
        className={className}
        {...rest}
      />
    );
  }
);

ImageWithFallback.displayName = 'ImageWithFallback';

export default ImageWithFallback;
