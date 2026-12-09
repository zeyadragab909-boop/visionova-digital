import { motion, useReducedMotion } from 'framer-motion'
import { Crosshair, Film, Globe, Heart, MessageCircle, Mic, Scissors, Search, Sparkles, TrendingUp, Users, Zap, ArrowUp } from 'lucide-react'
import FitStage from './FitStage'
import {
  BrowserTile, CalendarTile, ChipTile, CodeTile, ColorWheelTile, FunnelTile, LogoTile, PaletteTile, PhoneTile,
  PlatformsTile, PromptTile, ReportTile, SerpTile, SpendTile, StatTile, StoryboardTile, TimelineTile, TypeTile, PosterTile, VideoTile, WaveTile,
} from './Tiles'

const EASE = [0.22, 1, 0.36, 1]

// A positioned, softly floating element on the 560x490 scene canvas
function Float({ style, delay = 0, float = 8, still, children }) {
  const reduce = useReducedMotion()
  const idle = !reduce && !still
  return (
    <div className="sv__pos" style={style}>
      <motion.div initial={reduce ? false : { opacity: 0, y: 22, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.8, delay, ease: EASE }}>
        <div className={idle ? 'idle' : ''} style={{ '--amp': `${float}px`, '--dur': `${5 + delay * 2}s` }}>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

const at = (top, start, width) => ({ top, insetInlineStart: start, width })
const center = (width, top = '50%') => ({ top, insetInlineStart: '50%', width, marginInlineStart: -width / 2, transform: 'translateY(-50%)' })

// Hero illustrations: one distinct composition per service
const scenes = {
  social: (p) => (<>
    <Float {...p} style={center(240)} float={6}><div style={{ transform: 'scale(1.5)', transformOrigin: 'center', margin: '60px 45px' }}><PhoneTile /></div></Float>
    <Float {...p} delay={0.3} style={at(30, 8, 190)}><StatTile icon={Users} value="+24k" /></Float>
    <Float {...p} delay={0.5} style={at(330, 18, 96)} float={10}><ChipTile icon={Heart} value="2.4k" /></Float>
    <Float {...p} delay={0.7} style={at(110, 410, 100)} float={7}><ChipTile icon={MessageCircle} value="318" /></Float>
  </>),
  seo: (p) => (<>
    <Float {...p} style={center(360)} float={5}><SerpTile /></Float>
    <Float {...p} delay={0.3} style={at(10, 330, 200)}><StatTile icon={TrendingUp} value="+68%" /></Float>
    <Float {...p} delay={0.5} style={at(60, 6, 92)} float={9}><ChipTile icon={ArrowUp} value="#1" /></Float>
    <Float {...p} delay={0.7} style={at(410, 40, 58)} float={7}><ChipTile icon={Search} /></Float>
  </>),
  web: (p) => (<>
    <Float {...p} style={center(380)} float={5}><BrowserTile /></Float>
    <Float {...p} delay={0.3} style={at(250, 392, 160)} float={9}><div style={{ transform: 'scale(.9)', transformOrigin: 'top left' }}><PhoneTile /></div></Float>
    <Float {...p} delay={0.5} style={at(14, 14, 90)} float={8}><ChipTile icon={Zap} /></Float>
    <Float {...p} delay={0.7} style={at(420, 24, 70)} float={7}><ChipTile icon={Globe} value="EN·AR" /></Float>
  </>),
  ads: (p) => (<>
    <Float {...p} style={center(300)} float={5}><FunnelTile /></Float>
    <Float {...p} delay={0.3} style={at(12, 360, 170)}><SpendTile /></Float>
    <Float {...p} delay={0.5} style={at(380, 12, 180)} float={9}><PlatformsTile /></Float>
    <Float {...p} delay={0.7} style={at(70, 12, 60)} float={7}><ChipTile icon={Crosshair} /></Float>
  </>),
  aiVideo: (p) => (<>
    <Float {...p} style={center(340)} float={5}><VideoTile /></Float>
    <Float {...p} delay={0.3} style={at(10, 6, 230)}><PromptTile /></Float>
    <Float {...p} delay={0.5} style={at(330, 410, 120)} float={9}><ChipTile icon={Sparkles} value="AI" /></Float>
    <Float {...p} delay={0.7} style={at(410, 40, 90)} float={7}><ChipTile icon={Mic} /></Float>
  </>),
  videoEditing: (p) => (<>
    <Float {...p} style={center(400)} float={5}><TimelineTile /></Float>
    <Float {...p} delay={0.3} style={at(30, 20, 80)} float={8}><ChipTile icon={Scissors} /></Float>
    <Float {...p} delay={0.5} style={at(420, 40, 190)} float={7}><WaveTile /></Float>
    <Float {...p} delay={0.7} style={at(70, 450, 80)} float={10}><ChipTile icon={Film} /></Float>
  </>),
  graphic: (p) => (<>
    <Float {...p} style={center(250)} float={5}><LogoTile /></Float>
    <Float {...p} delay={0.3} style={at(20, 14, 150)}><PaletteTile /></Float>
    <Float {...p} delay={0.5} style={at(360, 390, 150)} float={9}><TypeTile /></Float>
    <Float {...p} delay={0.7} style={at(60, 420, 100)} float={8}><PosterTile /></Float>
  </>),
}

export default function ServiceScene({ serviceKey, still = false, className = '' }) {
  const Scene = scenes[serviceKey]
  return (
    <FitStage className={`sv ${className}`}>
      <div className="sv__ring" aria-hidden="true" /><div className="sv__ring sv__ring--2" aria-hidden="true" />
      <div className="sv__glow" aria-hidden="true" />
      <Scene still={still} />
    </FitStage>
  )
}
