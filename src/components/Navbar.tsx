'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/library', label: 'Library' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/enquiry', label: 'Enquiry' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div style={{ background: 'var(--navy)', color: '#ccc', fontSize: '0.78rem' }}
        className="py-1.5 px-4 hidden md:flex justify-between items-center">
        <span>📞 +91 7995351591 &nbsp;|&nbsp; ✉ montfortschool.kadapa@gmail.com</span>
        <span>CBSE Affiliation No: 130372 &nbsp;|&nbsp; Admissions Open 2026–27</span>
      </div>

      {/* Main Navbar */}
      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,22,40,0.97)' : 'var(--navy)',
          boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'var(--gold)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '1.3rem', color: 'var(--navy)',
              fontFamily: 'Georgia, serif', flexShrink: 0
            }}>M</div>
            <div>
              <div style={{
                color: '#fff', fontFamily: 'Georgia, serif',
                fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.2
              }}>Montfort School</div>
              <div style={{ color: 'var(--gold)', fontSize: '0.7rem', letterSpacing: '1px' }}>
                KADAPA · CBSE AFFILIATED
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link href={link.href}
                  className="px-3 py-2 text-sm font-semibold rounded transition-all duration-200"
                  style={{ color: '#ddd', letterSpacing: '0.3px' }}
                  onMouseEnter={e => {
                    (e.target as HTMLElement).style.color = 'var(--gold)'
                    ;(e.target as HTMLElement).style.background = 'rgba(244,196,48,0.1)'
                  }}
                  onMouseLeave={e => {
                    (e.target as HTMLElement).style.color = '#ddd'
                    ;(e.target as HTMLElement).style.background = 'transparent'
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/enquiry" className="btn-primary ml-3" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                Apply Now
              </Link>
            </li>
          </ul>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)}>
            <div style={{ width: 24, height: 2, background: '#fff', marginBottom: 5, transition: '0.3s',
              transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
            <div style={{ width: 24, height: 2, background: '#fff', marginBottom: 5,
              opacity: open ? 0 : 1, transition: '0.3s' }} />
            <div style={{ width: 24, height: 2, background: '#fff', transition: '0.3s',
              transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div style={{ background: '#122040', borderTop: '1px solid rgba(255,255,255,0.1)' }}
            className="lg:hidden px-4 pb-4">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className="block py-3 text-sm font-semibold border-b"
                style={{ color: '#ddd', borderColor: 'rgba(255,255,255,0.08)' }}
                onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/enquiry" className="btn-primary mt-4 block text-center"
              onClick={() => setOpen(false)}>Apply Now</Link>
          </div>
        )}
      </nav>
    </>
  )
}
