import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Events from './components/Events'
import Anniversary from './components/Anniversary'
import About from './components/About'
import Ministries from './components/Ministries'
import BiblicalSchool from './components/BiblicalSchool'
import ChurchLife from './components/ChurchLife'
import ChurchEventPage from './components/ChurchEventPage'
import Pastors from './components/Pastors'
import Cultos from './components/Cultos'
import Baptism from './components/Baptism'
import NewMembers from './components/NewMembers'
import PrayerForm from './components/PrayerForm'
import Donation from './components/Donation'
import MyKids from './components/MyKids'
import MapLocation from './components/MapLocation'
import Footer from './components/Footer'
import './index.css'

function App() {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash)
  const isChurchLifePage = currentHash === '#acontece'
  const eventPhotoSlug = currentHash.startsWith('#fotos/')
    ? decodeURIComponent(currentHash.slice('#fotos/'.length))
    : null

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash)

      if (window.location.hash && window.location.hash !== '#acontece') {
        window.requestAnimationFrame(() => {
          const targetId = decodeURIComponent(window.location.hash.slice(1))
          const target = document.getElementById(targetId)
          if (target) {
            window.lenis?.scrollTo(target, { offset: 0, duration: 1.4, force: true })
          }
        })
      } else if (!window.location.hash) {
        window.requestAnimationFrame(() => {
          window.lenis?.scrollTo(0, { duration: 1.4, force: true })
        })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!isChurchLifePage && !eventPhotoSlug) return undefined

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      window.lenis?.scrollTo(0, { immediate: true, force: true })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [currentHash, eventPhotoSlug, isChurchLifePage])

  useEffect(() => {
    // Scroll suave (roda do mouse) + navegação suave por âncoras (#id)
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      allowNestedScroll: true,
      autoRaf: true,
    })
    window.lenis = lenis

    const handleAnchorClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const id = decodeURIComponent(link.getAttribute('href').slice(1))
      if (!id) return
      if (id === 'acontece' || id.startsWith('fotos/')) return
      const target = document.getElementById(id)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: 0, duration: 1.4, force: true })
      history.replaceState(null, '', `#${id}`)
    }
    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      lenis.destroy()
      delete window.lenis
    }
  }, [])

  useEffect(() => {
    // Reveal Observer logic
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const revealSelectors = [
      '.about-visual',
      '.about-content',
      '.pastor-card',
      '.culto-card',
      '.prayer-content',
      '.prayer-form-wrap',
      '.instituto-content',
      '.instituto-visual',
      '.oferta-card',
      '.location-info',
      '.map-wrap',
      '.section-header',
      '.event-card',
      '.baptism-content',
      '.baptism-visual',
      '.baptism-cta',
      '.new-members-content',
      '.new-members-visual',
      '.mykids-content',
      '.biblical-academy-card',
      '.church-life-card',
    ]

    revealSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.setAttribute('data-reveal', '')
        if (i > 0 && i < 4) el.setAttribute('data-reveal-delay', String(i))
        revealObserver.observe(el)
      })
    })

    return () => {
      revealObserver.disconnect()
    }
  }, [])

  return (
    <>
      <Navbar />
      {eventPhotoSlug ? (
        <ChurchEventPage slug={eventPhotoSlug} />
      ) : isChurchLifePage ? (
        <main id="main-content">
          <ChurchLife isPage />
        </main>
      ) : (
        <main id="main-content">
          <Hero />
          <Events />
          <ChurchLife />
          <Anniversary />
          <About />
          <Ministries />
          <BiblicalSchool />
          <Pastors />
          <Cultos />
          <Baptism />
          <NewMembers />
          <PrayerForm />
          <Donation />
          <MyKids />
          <MapLocation />
        </main>
      )}
      {!isChurchLifePage && !eventPhotoSlug && <Footer />}
    </>
  )
}

export default App