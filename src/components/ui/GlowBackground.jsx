export default function GlowBackground({ grid = true }) {
  return (
    <div className="glow-bg" aria-hidden="true">
      {grid && <div className="glow-bg__grid" />}
    </div>
  )
}
