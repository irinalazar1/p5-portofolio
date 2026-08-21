// components/GlitchBox.jsx
import { useMemo } from 'react'

function GlitchBox({ children, active, stripCount = 10 }) {
    const strips = useMemo(() => {
    const result = []
    for (let i = 0; i < stripCount; i++) {
        const top = Math.random() * 100
        const bandHeight = Math.random() * 10 + 3
        result.push({
        top,
        bottom: Math.max(0, 100 - top - bandHeight),
        xJump: Math.floor(Math.random() * 50 - 25),   // was ±12, now ±25 — bigger tears
        hue: Math.floor(Math.random() * 80 - 40),      // was ±25, now ±40 — more color shift
        duration: 0.6 + Math.random() * 0.6,           // was 0.15-0.3s, now 0.6-1.2s
        delay: Math.random() * 0.5,                    // was 0-0.15s, now 0-0.5s
        })
    }
    return result
    }, [stripCount])

  return (
    <div style={{ position: 'relative' }}>
      {children}

      {active &&
        strips.map((s, i) => (
          <div
            key={i}
            className="glitch-strip-overlay"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              clipPath: `inset(${s.top}% 0 ${s.bottom}% 0)`,
              '--glitch-x': `${s.xJump}px`,
              '--glitch-hue': `${s.hue}deg`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          >
            {children}
          </div>
        ))}
    </div>
  )
}

export default GlitchBox