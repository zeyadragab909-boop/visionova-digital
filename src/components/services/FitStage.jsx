import { useLayoutEffect, useRef, useState } from 'react'

// Renders children on a fixed design canvas (w x h) and scales it to the available width.
// Lets illustrations use exact pixel layouts yet stay responsive.
export default function FitStage({ w = 560, h = 490, className = '', children }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const el = ref.current
    const update = () => setScale(Math.min(1, el.clientWidth / w))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={ref} className={`fit ${className}`} style={{ aspectRatio: `${w} / ${h}`, maxWidth: w }}>
      <div className="fit__stage" style={{ width: w, height: h, transform: `scale(${scale})` }}>{children}</div>
    </div>
  )
}
