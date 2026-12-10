'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue } from 'framer-motion'
import { ArrowUpRight, House, User, Briefcase, Trophy, FolderKanban, GraduationCap, FileText, Mail } from 'lucide-react'
import SkillBubbles from '@/components/SkillBubbles'
import SiteMenu from '@/components/SiteMenu'
import FlowingMenu from '@/components/FlowingMenu'
import WashingMachine from '@/components/WashingMachine'
import PixelGhost from '@/components/PixelGhost'
import AiBlob from '@/components/AiBlob'
import ToyCamera from '@/components/ToyCamera'
import OrbitSphere from '@/components/OrbitSphere'
import CuteGhost from '@/components/CuteGhost'
import HamsterWheel from '@/components/HamsterWheel'
import ShadowWalker from '@/components/ShadowWalker'
import Astronaut from '@/components/Astronaut'
import PixelTorch from '@/components/PixelTorch'
import HeroCharacter from '@/components/HeroCharacter'
import HomeAudio from '@/components/HomeAudio'
import Preloader from '@/components/Preloader'
import SmoothScroll from '@/components/SmoothScroll'
import BlockReveal from '@/components/BlockReveal'
import ProfileCard from '@/components/ProfileCard'
import Lanyard from '@/components/Lanyard'
import Mascot from '@/components/Mascot'
import { projects } from '@/lib/projects'
import { characters } from '@/lib/characters'
import { badges } from '@/lib/badges'
import { uiDesigns } from '@/lib/ui'
import { animations } from '@/lib/animations'

const decor = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
}
const skillDecor = { robot: '/icons/icon1.png', gamepad: '/icons/icon2.png', database: '/icons/icon3.png', bulb: '/icons/icon4.png' }
const gifs = [
  'hero-space-voyage-preview-eECLH3Yc.gif','hero-codenest-preview-Cgppc2qV.gif','hero-vex-ventures-preview-BczMFIiw.gif','hero-stellar-ai-v2-preview-DjvxjG3C.gif','hero-asme-preview-B_nGDnTP.gif','hero-transform-data-preview-Cx5OU29N.gif','hero-vitara-preview-Cjz2QYyU.gif','hero-terra-preview-BFjrCr7T.gif','hero-skyelite-preview-DHaZIgUv.gif','hero-aethera-preview-DknSlcTa.gif','hero-designpro-preview-D8c5_een.gif','hero-stellar-ai-preview-D3HL6bw1.gif','hero-xportfolio-preview-D4A8maiC.gif','hero-orbit-web3-preview-BXt4OttD.gif','hero-nexora-preview-cx5HmUgo.gif','hero-evr-ventures-preview-DZxeVFEX.gif','hero-planet-orbit-preview-DWAP8Z1P.gif','hero-new-era-preview-CocuDUm9.gif','hero-wealth-preview-B70idl_u.gif','hero-luminex-preview-CxOP7ce6.gif','hero-celestia-preview-0yO3jXO8.gif',
].map((name) => `https://motionsites.ai/assets/${name}`)

function FadeIn({ children, delay=0, x=0, y=30, className='' }: { children: React.ReactNode; delay?: number; x?: number; y?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration: .7, ease: [.25,.1,.25,1] }}>{children}</motion.div>
}
// every page in the site menu
const navItems=([['Home','/',House],['About','#about',User],['Experience','/experience',Briefcase],['Achievements','/achievements',Trophy],['Projects','/projects',FolderKanban],['Education','/education',GraduationCap],['Resume','/resume',FileText],['Contact','/contact',Mail]] as const).map(([label,href,Icon])=>({label,href,icon:<Icon/>}))
// small print under the socials in the menu
const menuSmall:[string,string][]=[['Business enquiries','/contact'],['Download résumé (PDF)','/resume.pdf'],['aadityaaaaa.jaiswar@gmail.com','mailto:aadityaaaaa.jaiswar@gmail.com'],['+91 77100 24884','tel:+917710024884']]
// links to this page or a section of it scroll instead of reloading / leaving #hash in the address bar
const samePage=(a:HTMLAnchorElement)=>a.origin===location.origin&&a.pathname===location.pathname
const scrollToLink=(a:HTMLAnchorElement)=>{
  const el=a.hash&&a.hash!=='#home'?document.getElementById(a.hash.slice(1)):null
  const smooth=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'
  if(el)el.scrollIntoView({behavior:smooth});else scrollTo({top:0,behavior:smooth})
  if(location.hash)history.replaceState(null,'',location.pathname+location.search)
}
// plain same-page links anywhere else on the page (footer, logo)
const onPageClick=(e:React.MouseEvent)=>{
  const a=(e.target as HTMLElement).closest('a')
  if(!a||e.defaultPrevented||a.target==='_blank'||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!samePage(a))return
  e.preventDefault();scrollToLink(a)
}
// pages that open with a fullscreen intro video
const intros:Record<string,string>={'/resume':'/resume-intro.mp4','/achievements':'/achievement.mp4'}
// leave for a link after `wait` ms, through its intro video if it has one; plain/modified clicks and new-tab links pass through
const navWithIntro=(e:React.MouseEvent,delay:number)=>{
  const a=(e.target as HTMLElement).closest('a')
  if(!a||a.target==='_blank'||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const go=()=>{location.href=a.href}
  const wait=matchMedia('(prefers-reduced-motion: reduce)').matches?0:delay
  // same-page links (Home, #about): scroll once the curtain is up, no reload, no hash in the URL
  if(samePage(a)){setTimeout(()=>scrollToLink(a),wait);return}
  const intro=intros[a.pathname]
  if(!intro){setTimeout(go,wait);return}
  // menu closes first, then a fullscreen intro video that fades in, fades to black, then navigates.
  // preloads while the menu closes; click/Esc skips, load/play errors fall through
  const v=document.createElement('video')
  v.src=intro;v.className='resume-intro';v.playsInline=true;v.preload='auto'
  const end=()=>{v.classList.add('out');setTimeout(go,500)}
  v.onended=v.onclick=end;v.onerror=go
  v.onplaying=()=>v.classList.add('on')
  const esc=(ev:KeyboardEvent)=>{if(ev.key==='Escape')end()}
  addEventListener('keydown',esc)
  // Back restores this page from bfcache with the blacked-out overlay still on top; clear it
  addEventListener('pageshow',()=>{v.remove();removeEventListener('keydown',esc)},{once:true})
  document.body.append(v)
  setTimeout(()=>v.play().catch(go),wait)
}
// from the menu: let its curtain close first
const navAfterClose=(e:React.MouseEvent)=>navWithIntro(e,700)
// quick links under the About text (same intros as the menu, no curtain to wait for)
const aboutLinks=[['Experience','/experience',Briefcase],['Achievements','/achievements',Trophy],['Resume','/resume',FileText]] as const
// landonorris.com style scroll-linked scale: the hero pins for one screen of scroll while the scroll scrubs it
// (content and all) down to a rounded card. Behind it the role marquee rises from the bottom,
// and the name fills the bands above and below it.
function Hero(){
  const ref=useRef<HTMLDivElement>(null)
  const {scrollYProgress:p}=useScroll({target:ref,offset:['start start','end end']})
  const scale=useTransform(p,[0,1],[1,.6]), borderRadius=useTransform(p,[0,1],[0,56])
  const marqueeY=useTransform(p,[0,1],['60svh','0svh'])
  // backdrop for the space the card leaves: the name in huge type above / below it
  const nameOpacity=useTransform(p,[.35,.95],[0,1]), nameScale=useTransform(p,[.35,1],[1.15,1])
  // the filled AADITYA passes under the navbar's white "aJ": flag it so CSS turns the mark dark only while it's over the pink
  const first=useRef<HTMLSpanElement>(null)
  const {scrollY}=useScroll()
  useMotionValueEvent(scrollY,'change',()=>{const r=nameOpacity.get()>.5&&first.current?.getBoundingClientRect();document.documentElement.toggleAttribute('data-name-under-mark',!!r&&r.top<60&&r.bottom>30)})
  useEffect(()=>()=>document.documentElement.removeAttribute('data-name-under-mark'),[])
  return <div ref={ref} className="hero-pin"><div className="hero-stick">
  <motion.div className="hero-name" aria-hidden="true" style={{opacity:nameOpacity,scale:nameScale}}><span ref={first}>Aaditya</span><span>Jaiswar</span></motion.div>
  <motion.div className="hero-marquee" style={{y:marqueeY}}><RoleMarquee/></motion.div>
  <motion.section style={{scale,borderRadius}} className="hero" id="home">
  <HeroCharacter/>
  <div className="hero-copy">
    {/* <FadeIn delay={.15} y={30}><h1>Aaditya<br/>Jaiswar</h1></FadeIn>
    <FadeIn delay={.3} y={20}><p className="hero-role">Software Engineer <i>|</i> AI &amp; Full-Stack Developer</p></FadeIn>
    <FadeIn delay={.45} y={20}><p className="hero-intro">Building intelligent systems and unforgettable digital experiences.</p></FadeIn> */}
  </div>
  <HeroSocials/>
</motion.section></div></div>}
function Marquee() { const ref=useRef<HTMLElement>(null); const {scrollY}=useScroll(); const x=useTransform(scrollY,y=>ref.current?(y-ref.current.offsetTop+innerHeight)*.3-200:-200), nx=useTransform(x,v=>-v); return <section ref={ref} className="marquee"><motion.div className="marquee-row" style={{x}}>{[...gifs.slice(0,11),...gifs.slice(0,11),...gifs.slice(0,11)].map((src,i)=><img key={i} src={src} alt="Selected project" loading="lazy" />)}</motion.div><motion.div className="marquee-row" style={{x:nx}}>{[...gifs.slice(11),...gifs.slice(11),...gifs.slice(11)].map((src,i)=><img key={i} src={src} alt="Selected project" loading="lazy" />)}</motion.div></section> }
const roles=['Software Development Engineer','Full-Stack Developer','AI & LLM Engineer','Backend & API Developer','Cloud & DevOps Engineer','Mobile App Developer','IoT Developer']
const socials:[string,string,React.ReactNode][]=[
  ['LinkedIn','https://www.linkedin.com/in/aadityaaaaa',<svg viewBox="0 0 122.88 122.31"><path fill="#0a66c2" d="M27.75,0H95.13a27.83,27.83,0,0,1,27.75,27.75V94.57a27.83,27.83,0,0,1-27.75,27.74H27.75A27.83,27.83,0,0,1,0,94.57V27.75A27.83,27.83,0,0,1,27.75,0Z"/><path fill="#fff" d="M49.19,47.41H64.72v8h.22c2.17-3.88,7.45-8,15.34-8,16.39,0,19.42,10.2,19.42,23.47V98.94H83.51V74c0-5.71-.12-13.06-8.42-13.06s-9.72,6.21-9.72,12.65v25.4H49.19V47.41ZM40,31.79a8.42,8.42,0,1,1-8.42-8.42A8.43,8.43,0,0,1,40,31.79ZM23.18,47.41H40V98.94H23.18V47.41Z"/></svg>],
  ['GitHub','https://github.com/aad1tyaaaaa',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#181717"/><path fill="#fff" transform="translate(4 4) scale(.6667)" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>],
  ['Instagram','https://www.instagram.com/aad1tyaaaaa',<svg viewBox="0 0 24 24"><defs><radialGradient id="ig-grad" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497"/><stop offset=".05" stopColor="#fdf497"/><stop offset=".45" stopColor="#fd5949"/><stop offset=".6" stopColor="#d6249f"/><stop offset=".9" stopColor="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="5" fill="url(#ig-grad)"/><path fill="#fff" transform="translate(4 4) scale(.6667)" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>],
  ['Spotify','/music',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#191414"/><path fill="#1DB954" transform="translate(3 3) scale(.75)" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.980-8.159-2.58-11.939-1.38-.479.12-1.020-.12-1.140-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.020.599-1.559.3z"/></svg>],
  ['Pinterest','https://www.pinterest.com/aadicandesign',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#fff"/><path fill="#E60023" transform="translate(3 3) scale(.75)" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>],
  ['YouTube','https://www.youtube.com/@aad1tyaaaaa',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#fff"/><path fill="#FF0000" transform="translate(3 3) scale(.75)" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>],
  ['Dribbble','https://dribbble.com/aadityaaaaa-jaiswar',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#EA4C89"/><path fill="#fff" transform="translate(3 3) scale(.75)" d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/></svg>],
  ['WhatsApp','https://wa.me/917710024884',<svg viewBox="0 0 512 512"><rect width="512" height="512" rx="105" fill="#48dd55"/><path fill="#fff" d="M379.56,131.67A172.4,172.4,0,0,0,256.67,80.73C161,80.73,83.05,158.64,83.05,254.42a173.47,173.47,0,0,0,23.2,86.82l-24.65,90,92.08-24.17a173.55,173.55,0,0,0,83,21.17h.07c95.73,0,173.69-77.91,173.69-173.69A172.73,172.73,0,0,0,379.53,131.7l0,0ZM256.72,399a144.17,144.17,0,0,1-73.52-20.14l-5.29-3.15L123.27,390l14.59-53.27-3.42-5.47a143.29,143.29,0,0,1-22.11-76.81C112.33,174.81,177.1,110,256.8,110A144.34,144.34,0,0,1,401.12,254.48c-.07,79.67-64.83,144.46-144.41,144.46v0ZM335.87,290.8c-4.32-2.2-25.68-12.67-29.65-14.12s-6.85-2.19-9.8,2.2-11.22,14.11-13.76,17-5.06,3.29-9.37,1.09-18.35-6.77-34.92-21.56c-12.88-11.5-21.61-25.74-24.15-30s-.29-6.71,1.92-8.83c2-1.93,4.32-5.06,6.51-7.6s2.88-4.32,4.32-7.26.74-5.42-.35-7.6-9.8-23.55-13.34-32.25c-3.49-8.51-7.12-7.32-9.79-7.47s-5.42-.13-8.29-.13a16,16,0,0,0-11.57,5.41c-4,4.32-15.2,14.86-15.2,36.22s15.54,42,17.72,44.91,30.61,46.76,74.14,65.54c10.34,4.440,18.42,7.11,24.72,9.18a60,60,0,0,0,27.32,1.71c8.35-1.23,25.68-10.49,29.31-20.62s3.63-18.83,2.55-20.62-3.91-3-8.29-5.22l0,0Z"/></svg>],
  ['Email','mailto:aadityaaaaa.jaiswar@gmail.com',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#EA4335"/><path d="M5 7.5h14v9H5z M5 7.5l7 5.5 7-5.5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"/></svg>],
  ['Phone','tel:+917710024884',<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#75C5DE"/><path fill="#fff" d="M8.6 5.5c.4 0 .7.2.9.6l1 2.3c.1.4 0 .8-.2 1l-1 1c.7 1.5 1.9 2.7 3.3 3.3l1-1c.3-.3.7-.4 1-.2l2.3 1c.4.2.6.5.6.9v2c0 .6-.5 1.1-1.1 1.1C10.7 18.5 5.5 13.3 5.5 7.2c0-.6.5-1.1 1.1-1.1z"/></svg>],
]
const phone='+91 77100 24884'
function HeroSocials(){
  const dialog=useRef<HTMLDialogElement>(null)
  const [copied,setCopied]=useState<'idle'|'ok'|'fail'>('idle')
  const copy=()=>navigator.clipboard.writeText(phone).then(()=>setCopied('ok'),()=>setCopied('fail')).finally(()=>setTimeout(()=>setCopied('idle'),2000))
  return <>
    <ul className="hero-socials" aria-label="Social links">{socials.map(([name,href,icon],i)=><FadeIn key={name} delay={.6+i*.08} y={0} x={20}><li>{name==='Phone'
      ?<button type="button" aria-label={name} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>{icon}</button>
      :<a href={href} {...(href.startsWith('/')?{}:{target:'_blank',rel:'noreferrer'})} aria-label={name}>{icon}</a>}</li></FadeIn>)}</ul>
    {/* backdrop click closes: the click target is the dialog itself only outside the card */}
    <dialog ref={dialog} className="phone-modal" aria-labelledby="phone-modal-title" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
      <div className="phone-card">
        <button type="button" className="phone-close" aria-label="Close" onClick={()=>dialog.current?.close()}>✕</button>
        <span id="phone-modal-title">call or text me</span>
        <a href="tel:+917710024884" className="phone-number">{phone}</a>
        <div className="phone-actions">
          <button type="button" className="contact-button" onClick={copy} aria-live="polite">{copied==='ok'?'Copied ✓':copied==='fail'?'Copy failed':'Copy to clipboard'}</button>
          <a href="tel:+917710024884" className="phone-call">Call</a>
        </div>
      </div>
    </dialog>
  </>
}
function RoleMarquee(){return <section className="role-marquee" aria-label={roles.join(', ')}><div className="role-track" aria-hidden="true">{[0,1].map(k=><div key={k}>{roles.map(r=><span key={r}>{r}<i>✦</i></span>)}</div>)}</div></section>}
const aboutText = "I’m a Software Development Engineer passionate about full-stack development, AI, IoT & Intelligent Systems, and building scalable products. I enjoy turning complex ideas into intelligent, practical experiences using modern technologies. Let’s build something incredible together!"
function AnimatedText() { return <BlockReveal text={aboutText} className="animated-text"/> }
const exploreItems=[
  // ponytail: no links/images yet; add link + image per row once those pages/visuals exist
  {text:'the character i design',link:'/characters',images:characters.map(c=>c.thumb),meta:`${characters.length} characters`},
  {text:'the animation i design',link:'/animations',images:animations.map(a=>a.thumb),imageShape:'landscape' as const,meta:`${animations.length} animations`},
  {text:'the UI i design',link:'/ui',images:uiDesigns.map(d=>d.thumb),imageShape:'landscape' as const,meta:`${uiDesigns.length} designs`},
  {text:'the component i design',link:'/components',nodes:[<WashingMachine key="wm"/>,<PixelGhost key="pg"/>,<AiBlob key="ai" size={200}/>,<ToyCamera key="tc"/>,<OrbitSphere key="os"/>,<CuteGhost key="cg"/>,<HamsterWheel key="hw"/>,<ShadowWalker key="sw"/>,<Astronaut key="as"/>,<PixelTorch key="pt"/>],meta:'10 components'},
  {text:'the badges i design',link:'/badges',images:badges.map(b=>b.thumb),imageShape:'circle' as const,meta:`${badges.length} badges`},
]
function Explore(){return <section className="explore" id="explore"><FadeIn><h2 className="hero-heading">Explore</h2></FadeIn><div className="explore-menu"><FlowingMenu items={exploreItems} speed={60} stretch={.6} magnet={.25} followCursor={.4} showIndex showArrow textColor="#d7e2ea" bgColor="#0c0c0c" marqueeBgColor="#e28bed" marqueeTextColor="#0c0c0c" borderColor="#d7e2ea22" ariaLabel="Explore the site" /></div></section>}
function About() { return <section className="about" id="about"><div className="about-grid">

  {/* ID card hanging from a short lanyard tied to the moon: sways gently; grab and pull to stretch the strap */}
  <Lanyard moon={decor.moon}>
    <ProfileCard name="Aaditya Jaiswar" title="Software Engineer · AI & Full-Stack" handle="aad1tyaaaaa" status="Mumbai, India" statusColor="#e28bed"
      contactText="Contact" avatarUrl="/hero/face-cutout.webp" backdropColor="#2a0f3a" onContactClick={()=>location.assign('/contact')}/>
    {/* stickers ride on the card: a smiley slapped on its corner, a cursor resting on the Contact button */}
    <img className="deco object" src={decor.object} alt="" draggable={false}/><img className="deco deco-group" src={decor.group} alt="" draggable={false}/>
  </Lanyard>
  <div className="about-content"><FadeIn><div className="about-head"><h2 className="hero-heading">About me</h2><img className="deco lego" src={decor.lego} alt=""/></div></FadeIn><AnimatedText/>
    <nav className="about-links" aria-label="More about me">{aboutLinks.map(([label,href,Icon],i)=><a key={href} href={href} onClick={e=>navWithIntro(e,0)} className={i===aboutLinks.length-1?'contact-button':'about-link'}><Icon size={16}/>{label}</a>)}</nav>
  </div>
</div></section> }
const services=[['01','Full-Stack Development','Building scalable web applications with React, Next.js, Node.js, Django, FastAPI, and modern databases, from responsive interfaces to production-ready backends.'],['02','AI & LLM Engineering','Developing intelligent AI solutions using LLMs, RAG, multi-agent systems, LangGraph, LangChain, Llama 3, and model fine-tuning with PEFT/LoRA.'],['03','Backend & API Development','Designing secure, high-performance backend systems with FastAPI, Django, Node.js, REST APIs, microservices, authentication, caching, and asynchronous processing.'],['04','Cloud & DevOps','Building reliable deployment pipelines and scalable infrastructure using Docker, Kubernetes, AWS, GCP, GitHub Actions, CI/CD, Redis, and cloud-native architectures.'],['05','IoT & Intelligent Systems','Developing real-time IoT solutions that connect devices, data, and intelligent analytics — including healthcare platforms, wearable data ingestion, and AI-powered applications.']]
const groups=[['services','Services',services]] as const
function Services(){return <section className="services">{groups.map(([id,heading,items])=><div key={id} id={id} className="service-group"><h2>{heading}</h2><div className="service-list">{items.map(([n,title,desc,meta]:readonly string[],i)=><FadeIn key={n} delay={i*.1}><article><strong>{n}</strong><div>{meta&&<span className="service-meta">{meta}</span>}<h3>{title}</h3><BlockReveal text={desc}/></div></article></FadeIn>)}</div></div>)}</section>}
// sites that refuse to be iframed (CSP frame-ancestors) show their screenshot instead
const noFrame:Record<string,string>={FeedingHands:'/projects/feeding-hands.png'}
function ProjectCard({project,index}:{project:typeof projects[number];index:number}) { const ref=useRef<HTMLDivElement>(null); const {scrollYProgress}=useScroll({target:ref,offset:['start end','start start']}); const scale=useTransform(scrollYProgress,[0,1],[1,1-(projects.length-1-index)*.03]);
  // once the next card has stacked over this one its live site is invisible: hide the iframe so the browser stops painting (and throttles) it
  const {scrollYProgress:past}=useScroll({target:ref,offset:['end end','end start']}); const [covered,setCovered]=useState(false); useMotionValueEvent(past,'change',v=>setCovered(index<projects.length-1&&v>=1)); const [n,cat,title,url,label]=project; return <div ref={ref} className="project-wrap" style={{top:`${index*28}px`}}><motion.article className="project-card" style={{scale}}><div className="project-top"><strong>{n}</strong><div><span>{cat}</span><h3>{title}</h3></div><a href={url} target="_blank" rel="noreferrer" className="live-button">{label} <ArrowUpRight size={16}/></a></div><div className="project-preview">{noFrame[title]?<img src={noFrame[title]} alt={`${title} homepage`} loading="lazy"/>:<iframe src={url} title={`${title} live preview`} loading="lazy" tabIndex={-1} style={{visibility:covered?'hidden':undefined}} />}</div></motion.article></div> }
function Projects(){return <section className="projects" id="projects"><h2 className="hero-heading">Project</h2><div className="project-list">{projects.map((p,i)=><ProjectCard key={p[0]} project={p} index={i}/>)}</div></section>}
// paint the footer with the video's own top-edge colours, read from the frames the browser actually renders,
// so the shade above the video stays in sync (decoder colour differences and any colour change in the clip included)
function useEdgeSync(){
  const sectionRef=useRef<HTMLElement>(null),videoRef=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
    const v=videoRef.current,s=sectionRef.current;if(!v||!s)return
    const N=24,ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});if(!ctx)return
    ctx.canvas.width=N;ctx.canvas.height=1
    let id=0
    const paint=()=>{
      if(!v.videoWidth)return
      ctx.drawImage(v,0,0,v.videoWidth,4,0,0,N,1)
      const p=ctx.getImageData(0,0,N,1).data
      s.style.background=`linear-gradient(90deg,${Array.from({length:N},(_,i)=>`rgb(${p[i*4]},${p[i*4+1]},${p[i*4+2]}) ${((i+.5)/N*100).toFixed(1)}%`).join()})`
    }
    // every rendered frame where supported; otherwise ~4×/s via timeupdate
    const loop=()=>{paint();id=v.requestVideoFrameCallback(loop)}
    const rvfc='requestVideoFrameCallback' in v,ev=rvfc?'loadeddata':'timeupdate'
    if(rvfc)id=v.requestVideoFrameCallback(loop)
    paint();v.addEventListener(ev,paint)
    return()=>{v.cancelVideoFrameCallback?.(id);v.removeEventListener(ev,paint)}
  },[])
  return{sectionRef,videoRef}
}
function Footer(){const{sectionRef,videoRef}=useEdgeSync();return <section ref={sectionRef} className="relative w-full bg-[linear-gradient(90deg,#8231b3_5.6%,#8b34a1_16.7%,#943890_27.8%,#9d3c7f_38.9%,#a6406e_50%,#af4460_61.1%,#b84752_72.2%,#c34b44_83.3%,#c84e35_94.4%)] flex flex-col z-10">
<div className="flex flex-col w-full px-4 sm:px-8 pt-6 text-white text-center">
<nav className="flex justify-between text-base sm:text-2xl font-semibold tracking-tight"><a href="#projects" className="hover:opacity-70">projects</a><a href="/" className="hover:opacity-70">aaditya jaiswar</a><a href="/contact" className="hover:opacity-70">contact</a></nav>
<h2 className="mt-10 sm:mt-16 mb-6 sm:mb-10 text-[clamp(3rem,10vw,9rem)] font-black leading-[.95] tracking-[-.05em]">Let&apos;s build<br/>together</h2>
<dl className="grid gap-2">
<dt className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/60">Email</dt><dd className="text-lg sm:text-2xl font-light"><a href="mailto:aadityaaaaa.jaiswar@gmail.com" className="hover:opacity-70">aadityaaaaa.jaiswar@gmail.com</a></dd>
<dt className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/60">Phone</dt><dd className="text-lg sm:text-2xl font-light"><a href="tel:+917710024884" className="hover:opacity-70">+91 77100 24884</a></dd>
<dt className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/60">Elsewhere</dt><dd className="text-lg sm:text-2xl font-light"><a href="https://www.linkedin.com/in/aadityaaaaa" target="_blank" rel="noreferrer" className="hover:opacity-70">LinkedIn</a> · <a href="https://github.com/aad1tyaaaaa" target="_blank" rel="noreferrer" className="hover:opacity-70">GitHub</a> · <a href="/resume" target="_blank" className="hover:opacity-70">Resume</a></dd>
</dl>
<small className="block mt-10 mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">© {new Date().getFullYear()} Aaditya Jaiswar · Mumbai</small>
</div>
{/* static gradient = the video's top edge as BT.709; useEdgeSync replaces it live once frames render */}
<video ref={videoRef} src="/footer.mp4" poster="/footer-poster.jpg" autoPlay muted loop playsInline aria-hidden="true" className="w-full aspect-[2056/996] object-cover block shrink-0" />
</section>}
export default function Page(){
// old /#home bookmarks: drop the hash (the hero is the top of the page anyway)
useEffect(()=>{if(location.hash==='#home')history.replaceState(null,'',location.pathname+location.search)},[])
return <main onClick={onPageClick}><SmoothScroll/><Preloader/><Mascot/><SiteMenu items={navItems} socials={socials.filter(([n])=>n!=='Phone'&&n!=='Email')} small={menuSmall} cta={{label:"Let's talk",href:'/contact'}} onNavigate={navAfterClose}/><HomeAudio src="/hero/home-theme.mp3"/><Hero/><About/><RoleMarquee/><Explore/><SkillBubbles decor={skillDecor}/><Services/><Projects/>{/* <Marquee/> */}<Footer/></main>}
