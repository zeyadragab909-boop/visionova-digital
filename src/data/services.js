import { serviceList } from './serviceSlugs.js'
import { Share2, Search, Code2, Megaphone, Clapperboard, Scissors, PenTool } from 'lucide-react'

// `key` maps to translations at services.items.<key>; `slug` is the future dedicated page URL.
const icons = { social: Share2, seo: Search, web: Code2, ads: Megaphone, aiVideo: Clapperboard, videoEditing: Scissors, graphic: PenTool }
export const services = serviceList.map((s) => ({ ...s, icon: icons[s.key] }))
export const getService = (slug) => services.find((s) => s.slug === slug)
