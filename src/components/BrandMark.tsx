interface BrandMarkProps {
  className?: string;
  tone?: 'gold-on-light' | 'gold-on-dark' | 'subtle-light';
}

export function BrandMark({
  className = 'w-8 h-8',
  tone = 'gold-on-light',
}: BrandMarkProps) {
  const lightFacet =
    tone === 'subtle-light'
      ? '#FAF8F3'
      : tone === 'gold-on-dark'
      ? '#E3BC68'
      : '#D2A74E';

  const darkFacet =
    tone === 'subtle-light'
      ? '#D8E0EA'
      : tone === 'gold-on-dark'
      ? '#A67E2C'
      : '#8F6A20';

  const ringColor =
    tone === 'subtle-light'
      ? '#FAF8F3'
      : tone === 'gold-on-dark'
      ? '#D2A74E'
      : '#0A2342';

  const centerFill = tone === 'gold-on-light' ? '#FAF8F3' : '#0A2342';

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle
        cx="100"
        cy="100"
        r="70"
        stroke={ringColor}
        strokeWidth="3.5"
      />
      {/* Intercardinal points (NE, SE, SW, NW) */}
      <polygon points="100,100 109,91 142,58 100,91" fill={lightFacet} />
      <polygon points="100,100 109,91 142,58 109,100" fill={darkFacet} />
      <polygon points="100,100 109,109 142,142 100,109" fill={darkFacet} />
      <polygon points="100,100 109,109 142,142 109,100" fill={lightFacet} />
      <polygon points="100,100 91,109 58,142 100,109" fill={lightFacet} />
      <polygon points="100,100 91,109 58,142 91,100" fill={darkFacet} />
      <polygon points="100,100 91,91 58,58 100,91" fill={darkFacet} />
      <polygon points="100,100 91,91 58,58 91,100" fill={lightFacet} />

      {/* Cardinal points (N, E, S, W) */}
      <polygon points="100,14 111,89 100,100" fill={lightFacet} />
      <polygon points="100,14 89,89 100,100" fill={darkFacet} />
      <polygon points="186,100 111,111 100,100" fill={darkFacet} />
      <polygon points="186,100 111,89 100,100" fill={lightFacet} />
      <polygon points="100,186 89,111 100,100" fill={lightFacet} />
      <polygon points="100,186 111,111 100,100" fill={darkFacet} />
      <polygon points="14,100 89,89 100,100" fill={darkFacet} />
      <polygon points="14,100 89,111 100,100" fill={lightFacet} />

      <circle
        cx="100"
        cy="100"
        r="5.5"
        fill={centerFill}
        stroke={lightFacet}
        strokeWidth="2"
      />
    </svg>
  );
}
