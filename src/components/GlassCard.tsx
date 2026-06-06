import { ReactNode, CSSProperties } from 'react';

interface Props {
  title?: string;
  children: ReactNode;
  style?: CSSProperties;
  noPadding?: boolean;
}

export default function GlassCard({ title, children, style, noPadding }: Props) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #1e1e3a 100%)',
        border: '1px solid rgba(79, 124, 255, 0.15)',
        borderRadius: 12,
        overflow: 'hidden',
        ...style,
      }}
    >
      {title && (
        <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(79, 124, 255, 0.1)' }}>
          <h3 style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>{title}</h3>
        </div>
      )}
      <div style={noPadding ? undefined : { padding: 20 }}>{children}</div>
    </div>
  );
}
