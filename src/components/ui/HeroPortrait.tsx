'use client';

import Image from 'next/image';
import { useState } from 'react';
import { profile } from '@/data/portfolio';

interface HeroPortraitProps {
  hasProfileImage: boolean;
}

export function HeroPortrait({ hasProfileImage }: HeroPortraitProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = hasProfileImage && !imageFailed;

  return (
    <div className="portrait-frame">
      <div className="portrait-backplate" aria-hidden="true" />
      {showImage ? (
        <Image
          className="portrait-image"
          src={profile.profileImage}
          alt={`Portrait of ${profile.fullName}`}
          width={800}
          height={1000}
          priority
          sizes="(max-width: 639px) 72vw, (max-width: 1023px) 42vw, 340px"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="portrait-fallback" role="img" aria-label={`Portrait placeholder for ${profile.fullName}`}>
          <span className="portrait-monogram" aria-hidden="true">MP</span>
          <span className="portrait-location">MADURAI · IN</span>
          <span className="portrait-accent" aria-hidden="true" />
        </div>
      )}
      <p className="portrait-caption">Based in Madurai, Tamil Nadu</p>
    </div>
  );
}
