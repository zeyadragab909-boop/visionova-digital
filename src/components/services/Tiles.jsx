import { ArrowUp, Check, Eye, Heart, MousePointerClick, Play, ShoppingCart, Sparkles, Wand2, Search, Instagram, Youtube, Linkedin } from 'lucide-react'
import { BrowserMockup, PhoneMockup, VideoMockup } from '../home/Mockups'
import { LogoMark } from '../brand/Logo'

// Illustrative "tiles": small CSS mockups with sample data and no readable copy, so they work in EN and AR.
const Tile = ({ className = '', children }) => <div className={`tl ${className}`} aria-hidden="true">{children}</div>
const Bar = ({ w = 60, dim }) => <i className={`tl-bar ${dim ? 'dim' : ''}`} style={{ width: `${w}%` }} />

export const PhoneTile = () => <div className="tl-free"><PhoneMockup /></div>
export const BrowserTile = () => <div className="tl-free tl-free--fill"><BrowserMockup /></div>
export const VideoTile = () => <div className="tl-free tl-free--fill"><VideoMockup /></div>

export const ChipTile = ({ icon: Icon, value }) => <Tile className="tl-chip"><Icon size={15} />{value && <b>{value}</b>}</Tile>

export const StatTile = ({ icon: Icon = Eye, value = '+24%' }) => (
  <Tile className="tl-stat">
    <div className="tl-stat__top"><span className="tl-ico"><Icon size={15} /></span><Bar w={40} dim /></div>
    <b className="tl-val" dir="ltr">{value}</b>
    <div className="tl-spark">{[30, 44, 38, 58, 52, 74, 90].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
  </Tile>
)

export const CalendarTile = () => {
  const marks = { 2: 1, 4: 2, 8: 1, 10: 3, 15: 2, 17: 1, 22: 3, 24: 2, 29: 1 }
  return (
    <Tile className="tl-cal">
      <div className="tl-row"><Bar w={34} /><Bar w={18} dim /></div>
      <div className="tl-cal__grid">{Array.from({ length: 35 }, (_, i) => <span key={i} className={marks[i] ? `m m${marks[i]}` : ''} />)}</div>
    </Tile>
  )
}

export const PostsTile = () => (
  <Tile className="tl-posts">
    {['a', 'b', 'c', 'd', 'e', 'f'].map((k, i) => (
      <span key={k} className={`post p-${k}`}>{i % 2 === 0 && <em><Heart size={9} /></em>}</span>
    ))}
  </Tile>
)

export const ReportTile = () => {
  const C = 2 * Math.PI * 20
  return (
    <Tile className="tl-report">
      <svg viewBox="0 0 52 52" className="tl-ring"><circle cx="26" cy="26" r="20" className="trk" /><circle cx="26" cy="26" r="20" className="val" strokeDasharray={C} strokeDashoffset={C * 0.1} transform="rotate(-90 26 26)" /></svg>
      <div className="tl-report__rows">{[88, 72, 94, 66].map((w, i) => <div key={i}><Check size={12} /><Bar w={w} dim /></div>)}</div>
    </Tile>
  )
}

export const SerpTile = () => (
  <Tile className="tl-serp">
    <div className="tl-serp__search"><Search size={14} /><Bar w={55} dim /></div>
    {[0, 1, 2].map((i) => (
      <div key={i} className={`tl-serp__res ${i === 0 ? 'top' : ''}`}>
        {i === 0 && <b className="rank">1</b>}
        <Bar w={28} dim /><Bar w={72} /><Bar w={92} dim /><Bar w={64} dim />
      </div>
    ))}
  </Tile>
)

export const KeywordsTile = () => (
  <Tile className="tl-kw">
    {[1, 3, 4, 7].map((n, i) => (
      <div key={n} className="tl-kw__row"><Bar w={[70, 55, 62, 48][i]} dim /><span className="tl-kw__pos" dir="ltr"><ArrowUp size={11} />{n}</span></div>
    ))}
  </Tile>
)

export const CodeTile = () => (
  <Tile className="tl-code">
    <div className="tl-dots"><i /><i /><i /></div>
    {[[0, 38, 'a'], [1, 56, 'b'], [1, 42, 'c'], [2, 64, 'a'], [2, 30, 'd'], [1, 24, 'b'], [0, 18, 'a']].map(([ind, w, c], i) => (
      <div key={i} className={`code c-${c}`} style={{ marginInlineStart: `${ind * 1.2}em`, width: `${w}%` }} />
    ))}
  </Tile>
)

export const FunnelTile = () => (
  <Tile className="tl-funnel">
    {[[Eye, 100, '48k'], [MousePointerClick, 68, '5.2k'], [ShoppingCart, 38, '640']].map(([Icon, w, n]) => (
      <div key={n} className="tl-funnel__bar" style={{ width: `${w}%` }}><Icon size={15} /><b dir="ltr">{n}</b></div>
    ))}
  </Tile>
)

export const PlatformsTile = () => (
  <Tile className="tl-plat">{[Search, Instagram, Youtube, Linkedin].map((Icon, i) => <span key={i}><Icon size={16} /></span>)}</Tile>
)

export const CreativesTile = () => (
  <Tile className="tl-ads">
    <div className="ad ad--sq"><Bar w={60} /><Bar w={40} dim /><u /></div>
    <div className="ad ad--wide"><span /><div><Bar w={80} /><Bar w={50} dim /></div></div>
    <div className="ad ad--tall"><Sparkles size={16} /></div>
  </Tile>
)

export const SpendTile = () => (
  <Tile className="tl-spend">
    <div className="tl-row"><Bar w={30} /><b className="tl-val sm" dir="ltr">3.2x</b></div>
    <div className="tl-spark tall">{[40, 52, 46, 66, 60, 82, 96].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
  </Tile>
)

export const PromptTile = () => (
  <Tile className="tl-prompt">
    <div className="tl-row"><Sparkles size={15} /><Bar w={30} dim /></div>
    <Bar w={92} dim /><Bar w={78} dim /><div className="tl-row"><Bar w={40} dim /><i className="caret" /></div>
    <span className="tl-prompt__btn"><Wand2 size={14} /></span>
  </Tile>
)

export const StoryboardTile = () => (
  <Tile className="tl-story">
    {[1, 2, 3, 4].map((n) => <span key={n} className={`fr fr${n}`}><b>{n}</b>{n === 2 && <Play size={12} fill="currentColor" />}</span>)}
  </Tile>
)

export const WaveTile = () => (
  <Tile className="tl-wave">
    <div className="tl-wave__bars">{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ '--d': `${(i % 7) * 0.12}s`, '--h': `${28 + ((i * 37) % 70)}%` }} />)}</div>
  </Tile>
)

export const ColorWheelTile = () => (
  <Tile className="tl-grade">
    <div className="tl-wheel"><i /></div>
    <div className="tl-sliders">{[70, 45, 82].map((w) => <div key={w}><Bar w={100} dim /><s style={{ insetInlineStart: `${w}%` }} /></div>)}</div>
  </Tile>
)

export const TimelineTile = () => (
  <Tile className="tl-edit">
    <div className="tl-edit__mon"><span className="orb" /><Play size={18} fill="currentColor" /></div>
    <div className="tl-edit__tracks">
      {[[22, 30, 36], [14, 40, 24], [34, 18, 30]].map((r, i) => (
        <div key={i}>{r.map((w, j) => <b key={j} className={`k${(i + j) % 3}`} style={{ width: `${w}%` }} />)}</div>
      ))}
      <span className="tl-edit__head" />
    </div>
  </Tile>
)

export const LogoTile = () => (
  <Tile className="tl-logo">
    <svg viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="46" className="g" /><circle cx="60" cy="60" r="30" className="g" />
      <path d="M12 60h96M60 12v96M26 26l68 68M94 26L26 94" className="g thin" />
    </svg>
    <LogoMark className="tl-logo__mark" />
  </Tile>
)

export const PaletteTile = () => <Tile className="tl-pal">{['#00B894', '#00E6B8', '#7FFFD4', '#0b0f0e', '#F3FFFC'].map((c) => <span key={c} style={{ background: c }} />)}</Tile>
export const TypeTile = () => (
  <Tile className="tl-type"><b>Aa</b><Bar w={80} /><Bar w={55} dim /><Bar w={68} dim /></Tile>
)
export const PosterTile = () => (
  <Tile className="tl-poster"><span className="sun" /><div><Bar w={70} /><Bar w={40} dim /></div></Tile>
)

// Registry used by the "sample deliverables" gallery on each service page
export const tileRegistry = {
  posts: PostsTile, report: ReportTile, calendar: CalendarTile, keywords: KeywordsTile, stat: () => <StatTile icon={Eye} value="+24%" />,
  code: CodeTile, creatives: CreativesTile, spend: SpendTile, storyboard: StoryboardTile, wave: WaveTile,
  colorwheel: ColorWheelTile, poster: PosterTile, browser: BrowserTile, phone: PhoneTile, video: VideoTile, timeline: TimelineTile,
}
