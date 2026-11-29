import type { CSSProperties } from 'react';

import { PullQuote } from '@/components/PullQuote';
import type { Founder } from '@/scenes/06-firma/content';

export function FounderCard({ founder, progress }: { founder: Founder; progress: number }) {
  return (
    <article
      data-founder-card
      style={{ ['--founder-progress']: String(progress) } as CSSProperties}
    >
      <div className="founder-portrait">
        <img
          alt={founder.portrait.alt}
          className="founder-portrait__image"
          decoding="async"
          height={founder.portrait.height}
          loading="lazy"
          src={founder.portrait.src}
          width={founder.portrait.width}
        />
      </div>
      <div className="founder-copy">
        <h3>{founder.name}</h3>
        <p className="founder-copy__role">{founder.role}</p>
        {founder.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <PullQuote cite={founder.name}>«{founder.quote}»</PullQuote>
      </div>
    </article>
  );
}
