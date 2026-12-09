import { Heart, MessageCircle, Play, ShoppingBag } from 'lucide-react'

// Purely illustrative CSS mockups for the demo projects (no real client work, no real text).

export function BrowserMockup() {
  return (
    <div className="mk-browser" aria-hidden="true">
      <div className="mk-browser__bar">
        <i /><i /><i />
        <span className="mk-browser__url" />
      </div>
      <div className="mk-browser__body">
        <div className="mk-browser__nav"><b /><span /><span /><span /><em><ShoppingBag size={12} /></em></div>
        <div className="mk-browser__hero">
          <div className="mk-browser__copy"><s className="w70" /><s className="w50" /><s className="w35 sm" /><u /></div>
          <div className="mk-browser__product"><span /></div>
        </div>
        <div className="mk-browser__grid">
          {[0, 1, 2, 3].map((i) => <div key={i} className={`mk-browser__card c${i}`}><span /><s className="w70" /><s className="w40 sm" /></div>)}
        </div>
      </div>
    </div>
  )
}

export function PhoneMockup() {
  const tiles = ['a', 'b', 'c', 'd', 'e', 'f']
  return (
    <div className="mk-phones" aria-hidden="true">
      <div className="mk-phone mk-phone--back">
        <div className="mk-phone__story"><span /><s className="w60" /></div>
        <div className="mk-phone__poster" />
      </div>
      <div className="mk-phone">
        <div className="mk-phone__notch" />
        <div className="mk-phone__head"><span className="mk-phone__avatar" /><div><s className="w70" /><s className="w40 sm" /></div></div>
        <div className="mk-phone__grid">{tiles.map((t) => <span key={t} className={`t-${t}`} />)}</div>
        <div className="mk-phone__actions"><Heart size={14} /><MessageCircle size={14} /></div>
      </div>
    </div>
  )
}

export function VideoMockup() {
  return (
    <div className="mk-video" aria-hidden="true">
      <div className="mk-video__screen">
        <span className="mk-video__orb" />
        <span className="mk-video__ring" />
        <span className="mk-video__play"><Play size={20} fill="currentColor" /></span>
      </div>
      <div className="mk-video__timeline">
        <div className="mk-video__track"><b className="w30 c1" /><b className="w22 c2" /><b className="w40 c3" /></div>
        <div className="mk-video__track"><b className="w18 c2" /><b className="w46 c1" /><b className="w24 c3" /></div>
        <span className="mk-video__head" />
      </div>
    </div>
  )
}
