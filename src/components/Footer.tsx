import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: '#aaa' }}>
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '1.3rem', fontWeight: 700, marginBottom: 8 }}>
            Montfort School
          </div>
          <div style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '1px', marginBottom: 14 }}>
            KADAPA · EST. 2012
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
            Nurturing excellence, character, and compassion through quality education grounded in Montfortian values.
          </p>
          <div style={{ color: 'var(--gold)', fontSize: '0.75rem', marginTop: 12 }}>
            Brothers of St. Gabriel Educational Society
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 16, fontSize: '0.95rem', letterSpacing: '1px' }}>QUICK LINKS</h4>
          {[
            ['/', 'Home'],
            ['/about', 'About Us'],
            ['/library', 'Library'],
            ['/gallery', 'Gallery'],
            ['/testimonials', 'Testimonials'],
            ['/enquiry', 'Admissions Enquiry'],
          ].map(([href, label]) => (
            <Link key={href} href={href}
              className="block text-sm mb-2 hover:text-yellow-400 transition-colors"
              style={{ color: '#aaa' }}>
              › {label}
            </Link>
          ))}
        </div>

        {/* Facilities */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 16, fontSize: '0.95rem', letterSpacing: '1px' }}>FACILITIES</h4>
          {['Smart Classrooms', 'Science Labs', 'Computer Lab', 'Sports Ground', 'Library & Reading Room', 'Transportation', 'Day Boarding'].map(f => (
            <div key={f} className="text-sm mb-2" style={{ color: '#aaa' }}>› {f}</div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 16, fontSize: '0.95rem', letterSpacing: '1px' }}>CONTACT US</h4>
          <div className="text-sm mb-3" style={{ color: '#aaa', lineHeight: 1.8 }}>
            On the Bypass Road, Near New RIMS,<br />
            Opp. YSR Sports School, Māmillapalle,<br />
            Kadapa – 516002,<br />
            Andhra Pradesh, India
          </div>
          <div className="text-sm mb-2" style={{ color: '#aaa' }}>
            📞 <a href="tel:+917995351591" style={{ color: '#aaa' }} className="hover:text-yellow-400">+91 7995351591</a>
          </div>
          <div className="text-sm mb-4" style={{ color: '#aaa' }}>
            ✉ <a href="mailto:montfortschool.kadapa@gmail.com" style={{ color: '#aaa' }} className="hover:text-yellow-400 text-xs">
              montfortschool.kadapa@gmail.com
            </a>
          </div>
          <Link href="/enquiry" className="btn-primary" style={{ fontSize: '0.82rem', padding: '9px 18px' }}>
            Enquire Now
          </Link>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '16px 0', textAlign: 'center', fontSize: '0.8rem', color: '#666' }}>
        © {new Date().getFullYear()} Montfort School, Kadapa. All rights reserved. &nbsp;|&nbsp; CBSE Affiliation No: 130372
      </div>
    </footer>
  )
}
