import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BatteryFull, Camera, Check, ChevronDown, Heart, Mail, X, Music2, Sparkles } from 'lucide-react'
import content from './data/siteContent'

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0)
  const [line, setLine] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      const next = Math.min(100, Math.round((Date.now() - start) / 15))
      setProgress(next)
      setLine(Math.min(content.homepage.loadingMessages.length - 1, Math.floor(next / 26)))
      if (next >= 100) {
        clearInterval(timer)
        setTimeout(onFinish, 250)
      }
    }, 35)
    return () => clearInterval(timer)
  }, [onFinish])
  return (
    <motion.div className="boot-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .55 }}>
      <div className="boot-window">
        <div className="window-top"><span>✳ SYSTEM STARTUP</span><span>21.0</span></div>
        <div className="boot-mark">a.</div>
        <p className="mono boot-kicker">AASHI'S PERSONAL COMPUTER ♡</p>
        <h1>Good things<br /><em>are loading.</em></h1>
        <div className="boot-log">
          {content.homepage.loadingMessages.slice(0, line + 1).map((m, i) => <p key={m} className={i === line ? 'active-log' : ''}>{i < line ? '✓' : '›'} {m}</p>)}
        </div>
        <div className="progress-meta mono"><span>BOOTING UP</span><span>{progress}%</span></div>
        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        <p className="mono boot-foot">PLEASE WAIT, BIRTHDAY GIRL.</p>
      </div>
    </motion.div>
  )
}

function Navbar() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const handler = () => {
      const ids = ['home', 'archive', 'letter']
      const current = ids.reverse().find(id => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * .45)
      if (current) setActive(current)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return <nav className="nav-shell">
    <a className="nav-logo" href="#home" onClick={e => { e.preventDefault(); scrollTo('home') }}>a<span>.</span></a>
    <div className="nav-links">
      {[['home', 'HOME'], ['archive', 'THE ARCHIVES'], ['letter', 'LETTER FOR YOU']].map(([id, label]) =>
        <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => scrollTo(id)}>{label}</button>
      )}
    </div>
    <span className="nav-version mono">VOL. 21 <span>✳</span></span>
  </nav>
}

function CameraCard() {
  const [flash, setFlash] = useState(false)
  const portrait = content.homepage.portrait
  return <div className={`camera-body ${flash ? 'camera-flash' : ''}`}>
    <div className="camera-brand"><span>PIXEL</span><span className="camera-lens-dot" /><span>SNAP 21</span></div>
    <div className="camera-screen">
      <div className="camera-screen-top mono"><span><i className="rec-dot" /> REC</span><span>CAM 21</span><span><BatteryFull size={14} /></span></div>
      {portrait ? <img src={portrait} alt={`${content.birthdayGirl.name} portrait`} className="camera-portrait" /> :
        <div className="portrait-placeholder">
          <div className="placeholder-sun" />
          <div className="placeholder-person"><span /></div>
        </div>}
      <div className="camera-screen-bottom mono"><span>{content.homepage.timestamp}</span><span>♥ 21</span></div>
    </div>
    <div className="camera-controls">
      <div className="camera-control-small" />
      <button aria-label="Take a pretend photo" className="shutter" onClick={() => { setFlash(true); setTimeout(() => setFlash(false), 350) }}><span /></button>
      <div className="camera-control-small speaker"><span /><span /><span /></div>
    </div>
    <div className="camera-file mono"><span>{content.homepage.fileName}</span></div>
  </div>
}

function Hero() {
  return <section id="home" className="hero-section section-pad">
    <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
    <div className="hero-topline mono"><span>FAVOURITE GIRL ♡</span><span>EST. {content.birthdayGirl.age - 21 + 2005} · STILL ICONIC</span></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-star">✳</span> A VERY SPECIAL EDITION</div>
        <h1>{content.homepage.heading}<span className="title-period">_</span></h1>
        <div className="version-pill mono">VERSION {content.birthdayGirl.age}.0 <span>✦</span></div>
        <p className="hero-subtitle">{content.homepage.subtitle}</p>
        <p className="hero-intro">{content.homepage.intro}</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => scrollTo('archive')}>ENTER HER WORLD <ArrowDown size={16} /></button>
        </div>
        <div className="status-chip mono"><span className="status-dot" /> CURRENT STATUS: {content.homepage.status}</div>
      </div>
      <div className="hero-visual">
        <div className="sticker sticker-top">MAIN<br />CHARACTER<br />ENERGY <Sparkles size={17} /></div>
        <CameraCard />
        <div className="sticker sticker-bottom"><span className="sticker-heart">♥</span><span>100%<br />THAT GIRL</span></div>
        <span className="floating-star star-a">✳</span><span className="floating-star star-b">✧</span>
      </div>
    </div>
    <div className="hero-bottomline"><span className="mono">SCROLL TO EXPLORE</span><div className="scroll-line"><span /></div><span className="hand-note">it's all about you ↘</span></div>
  </section>
}

function Lightbox({ photos, index, setIndex, onClose }) {
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((index + 1) % photos.length)
      if (e.key === 'ArrowLeft') setIndex((index - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [index, photos.length, onClose, setIndex])
  const photo = photos[index]
  return <motion.div className="lightbox-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div className="lightbox-window" initial={{ y: 18, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: .97 }} onClick={e => e.stopPropagation()}>
      <div className="lightbox-top mono"><span><i className="rec-dot" /> NOW VIEWING · {String(index + 1).padStart(2, '0')}/{String(photos.length).padStart(2, '0')}</span><button onClick={onClose} aria-label="Close"><X size={19} /></button></div>
      <div className={`lightbox-image placeholder-${photo.tone || 'sage'}`}>
        {photo.image ? <img src={photo.image} alt={photo.caption} /> : <PlaceholderArt tone={photo.tone} large />}
      </div>
      <div className="lightbox-caption"><div><span className="mono">{photo.category}</span><h3>{photo.caption}</h3><p>{photo.date}</p></div>
        <div className="lightbox-controls"><button aria-label="Previous photo" onClick={() => setIndex((index - 1 + photos.length) % photos.length)}><ArrowLeft /></button><button aria-label="Next photo" onClick={() => setIndex((index + 1) % photos.length)}><ArrowRight /></button></div>
      </div>
    </motion.div>
  </motion.div>
}

function PlaceholderArt({ tone = 'sage', large = false }) {
  return <div className={`placeholder-art tone-${tone} ${large ? 'large' : ''}`}>
    <div className="art-sun" /><div className="art-hill hill-one" /><div className="art-hill hill-two" />
    <div className="art-sparkle">✳</div><span className="art-label mono">PHOTO SLOT</span>
  </div>
}

function Archive() {
  const [selected, setSelected] = useState(null)
  const photos = content.gallery.photos
  return <section id="archive" className="archive-section section-pad">
    <div className="section-heading">
      <div><div className="eyebrow"><span className="eyebrow-star">✳</span> THE CAMERA ROLL, BUT MAKE IT A MUSEUM</div>
        <h2>{content.gallery.title}</h2><p>{content.gallery.subtitle}</p></div>
      <div className="archive-stamp"><span>THE</span><strong>21</strong><span>COLLECTION</span></div>
    </div>
    <div className="memory-bar mono"><span><Camera size={15} /> MEMORY CARD: AASHIKA_21</span><span>TOTAL FILES: {String(photos.length).padStart(2, '0')} <span className="memory-led" /></span></div>
    <div className="gallery-grid">
      {photos.map((photo, i) => <motion.button key={photo.id} className={`photo-card photo-${i + 1}`} onClick={() => setSelected(i)} whileHover={{ y: -7, rotate: 0, scale: 1.015 }} transition={{ type: 'spring', stiffness: 280, damping: 18 }}>
        <div className={`photo-image placeholder-${photo.tone || 'sage'}`}>
          {photo.image ? <img src={photo.image} alt={photo.caption} /> : <PlaceholderArt tone={photo.tone} />}
          <span className="photo-index mono">0{i + 1}</span>
        </div>
        <div className="photo-info"><span className="mono">{photo.category}</span><strong>{photo.caption}</strong><small>{photo.date}</small></div>
        <span className="photo-tape" />
      </motion.button>)}
    </div>
    <div className="archive-footer"><span className="hand-note">little moments, very big deal.</span><span className="mono">END OF MEMORY CARD <Heart size={13} fill="currentColor" /></span></div>
    <AnimatePresence>{selected !== null && <Lightbox photos={photos} index={selected} setIndex={setSelected} onClose={() => setSelected(null)} />}</AnimatePresence>
  </section>
}

function BirthdayLetter() {
  const [opened, setOpened] = useState(false)
  return <section id="letter" className="letter-section section-pad">
    <div className="letter-heading"><div className="eyebrow"><span className="eyebrow-star">✳</span> ONE LAST THING</div><h2>{content.letter.heading}</h2><p>Just a little reminder of how loved you are.</p></div>
    <div className={`letter-stage ${opened ? 'is-open' : ''}`}>
      <div className="envelope-wrap">
        <div className="envelope-back" />
        <div className="letter-paper">
          <div className="letter-paper-inner">
            <div className="letter-topline mono"><span>HAPPY BIRTHDAY AASHI ♡</span><span>NO. 021</span></div>
            <div className="letter-flower">✿</div>
            <p className="letter-dear">Dearest Aashi,</p>
            <p className="letter-message">{content.letter.message}</p>
            <p className="letter-closing">{content.letter.closing}</p>
            <div className="letter-signoff"><span>with lots of love,</span><strong>{content.letter.sender}</strong></div>
          </div>
        </div>
        <div className="envelope-front"><div className="envelope-flap" /><div className="envelope-label mono">TO: {content.birthdayGirl.name.toUpperCase()}</div><div className="envelope-seal">a<span>♥</span></div></div>
        {!opened && <button className="open-letter-button" onClick={() => setOpened(true)}>OPEN YOUR LETTER <Mail size={15} /></button>}
        {opened && <button className="close-letter-button mono" onClick={() => setOpened(false)}>CLOSE LETTER <ChevronDown size={14} /></button>}
      </div>
    </div>
    <div className="birthday-reveal"><div className="reveal-stars">✳　✧　✳</div><p className="mono">THE BEST IS YET TO COME</p><h2>{content.finalScreen.heading}</h2><p>{content.finalScreen.message}</p><div className="reveal-heart">♥</div></div>
    <div className="footer-line"><span className="mono">AASHIKA.EXE · VERSION 21.0</span><button onClick={() => scrollTo('home')} className="back-top mono">BACK TO TOP <ArrowUp size={13} /></button></div>
  </section>
}

export default function App() {
  const [booted, setBooted] = useState(false)
  return <div className="site-shell">
    <AnimatePresence>{!booted && <LoadingScreen onFinish={() => setBooted(true)} />}</AnimatePresence>
    <Navbar />
    <main><Hero /><Archive /><BirthdayLetter /></main>
    <div className="side-vertical mono">A LITTLE INTERNET MAGIC · MADE FOR AASHIKA</div>
  </div>
}