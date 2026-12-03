import { ImageResponse } from 'next/og';

import { OG_COLORS, OG_FOOTER, OG_LABEL, OG_SIZE } from '@/constants/og.constants';

interface OgImageProps {
  eyebrow: string;
  title: string;
  description?: string;
}

function OgMark() {
  return (
    <svg width="64" height="64" viewBox="0 0 32 32">
      <rect width="32" height="32" rx="7.5" fill={OG_COLORS.ink} />
      <g strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M12.8 7.5 10.6 24.5" stroke={OG_COLORS.surface} />
        <path d="M20.4 7.5 18.2 24.5" stroke={OG_COLORS.surface} />
        <path d="M7 19.4h17.5" stroke={OG_COLORS.surface} />
        <path d="M7.5 12.6h17.5" stroke={OG_COLORS.signal} />
      </g>
    </svg>
  );
}

export const renderOgImage = ({ eyebrow, title, description }: OgImageProps) =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 64,
        backgroundColor: OG_COLORS.surface,
        color: OG_COLORS.ink,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22 }}>
        <span style={{ color: OG_COLORS.signal }}>{eyebrow}</span>
        <span style={{ color: OG_COLORS.muted }}>{OG_LABEL}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <span style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {title}
        </span>
        {description ? (
          <span style={{ fontSize: 32, color: OG_COLORS.muted, lineHeight: 1.3 }}>{description}</span>
        ) : null}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: `2px solid ${OG_COLORS.rule}`,
          paddingTop: 28,
        }}
      >
        <OgMark />
        <div style={{ display: 'flex', gap: 36, fontSize: 24, color: OG_COLORS.muted }}>
          {OG_FOOTER.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </div>,
    OG_SIZE,
  );
