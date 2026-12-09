import { CalendarTile, CodeTile, FunnelTile, ReportTile, SerpTile, StoryboardTile, TypeTile } from '../services/Tiles'

const covers = { report: ReportTile, serp: SerpTile, type: TypeTile, funnel: FunnelTile, code: CodeTile, story: StoryboardTile, calendar: CalendarTile }

// Generated "featured image": accent-tinted stage with a sample mockup tile (no external images needed).
export default function ArticleCover({ article, className = '' }) {
  const Tile = covers[article.cover] || ReportTile
  return (
    <div className={`cover ${className}`} style={{ '--sv-accent': article.accent, '--sv-accent2': article.accent2 }} aria-hidden="true">
      <span className="cover__glow" /><span className="cover__grid" />
      <div className="cover__tile"><Tile /></div>
    </div>
  )
}
