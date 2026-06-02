"use client";

import { ShieldCheck } from "lucide-react";
import { forwardRef } from "react";

interface ShareCardProps {
  subject: string;
  score: number;
}

export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(({ subject, score }, ref) => {
  return (
    <div
      ref={ref}
      style={{
        all: 'initial',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: -50,
        opacity: 0,
        pointerEvents: 'none',
        width: '500px',
        height: '500px',
        backgroundColor: '#0b1220',
        fontFamily: 'sans-serif'
      }}
    >
      <div
        style={{
          width: '500px',
          height: '500px',
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          backgroundColor: '#0b1220',
          backgroundImage: 'linear-gradient(to bottom right, rgba(61, 162, 255, 0.1), transparent, rgba(147, 51, 234, 0.1))',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', border: '1px solid rgba(61, 162, 255, 0.3)', backgroundColor: 'rgba(61, 162, 255, 0.2)', justifyContent: 'center' }}>
              <ShieldCheck size={24} color="#3da2ff" />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8', margin: 0 }}>Online Reputation Score</h3>
            <p style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.6)', margin: '-4px 0 0 0', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Subject: {subject}</p>
            <div style={{ position: 'relative', display: 'inline-block', marginTop: '16px' }}>
              <span style={{ fontSize: '96px', fontWeight: 900, lineHeight: 1, color: '#ffffff' }}>{score}</span>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#3da2ff', position: 'absolute', right: '-48px', bottom: '16px' }}>/100</span>
            </div>
          </div>

          <div style={{ padding: '8px 24px', borderRadius: '9999px', border: '1px solid rgba(61, 162, 255, 0.2)', backgroundColor: 'rgba(61, 162, 255, 0.1)' }}>
            <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#3da2ff', margin: 0 }}>
              Better than {Math.floor((score / 100) * 90)}% of analyzed profiles
            </p>
          </div>

          <div style={{ paddingTop: '32px', width: '100%', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <p style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', margin: 0 }}>
              Get yours at: <span style={{ color: '#3da2ff' }}>repfix.ai</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

ShareCard.displayName = "ShareCard";
