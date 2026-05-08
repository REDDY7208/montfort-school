'use client'
import Link from 'next/link'

const stats = [
  { value: '2012', label: 'Established' },
  { value: '1200+', label: 'Students' },
  { value: '80+', label: 'Faculty' },
  { value: '22:1', label: 'Student-Teacher Ratio' },
]

const programs = [
  { icon: '🎒', title: 'Nursery & KG', desc: 'Montessori-inspired early childhood education fostering curiosity, creativity and foundational skills.' },
  { icon: '📚', title: 'Primary School', desc: 'Grades 1–5 with activity-based learning, smart classrooms and bilingual approach.' },
  { icon: '🔬', title: 'Upper Primary', desc: 'Grades 6–8 with science labs, project-based learning and leadership programs.' },
  { icon: '🏆', title: 'Secondary', desc: 'Grades 9–10 CBSE with comprehensive board preparation, counselling and career guidance.' },
]

const facilities = [
  { icon: '💻', name: 'Computer Lab', desc: 'State-of-the-art computers with high-speed internet for digital literacy.' },
  { icon: '🔬', name: 'Science Labs', desc: 'Well-equipped Physics, Chemistry, and Biology laboratories.' },
  { icon: '📖', name: 'Library', desc: 'Over 5,000 books, periodicals, and digital resources.' },
  { icon: '⚽', name: 'Sports Ground', desc: 'Large play area for cricket, football, athletics, and more.' },
  { icon: '🎨', name: 'Art & Craft Room', desc: 'Creative space for painting, crafts, and fine arts.' },
  { icon: '🚌', name: 'Transportation', desc: 'Safe, GPS-tracked school buses covering major routes in Kadapa.' },
]

const news = [
  { date: 'May 2025', title: 'Annual Sports Day 2025 – A Grand Celebration of Athletic Excellence' },
  { date: 'Apr 2025', title: 'Class 10 CBSE Results: Montfort Students Excel with 100% Pass Rate' },
  { date: 'Mar 2025', title: 'Science Exhibition – Student Innovations Shine at District Level' },
  { date: 'Feb 2025', title: 'Admissions Open for Academic Year 2026–27 – Limited Seats' },
]

export default function HomePage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        minHeight: '92vh',
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 50%, #0d2044 100%)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
        {/* Geometric decorations */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: 500, height: 500, borderRadius: '50%',
          border: '2px solid rgba(244,196,48,0.15)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', top: '60px', right: '60px',
          width: 300, height: 300, borderRadius: '50%',
          border: '2px solid rgba(244,196,48,0.1)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: '-100px', left: '-60px',
          width: 400, height: 400, borderRadius: '50%',
          background: 'rgba(244,196,48,0.04)',
          pointerEvents: 'none'
        }} />
        {/* Cross watermark */}
        <div style={{
          position: 'absolute', right: '6%', top: '50%', transform: 'translateY(-50%)',
          fontSize: '18rem', color: 'rgba(244,196,48,0.04)',
          fontFamily: 'Georgia, serif', lineHeight: 1, pointerEvents: 'none',
          userSelect: 'none'
        }}>✝</div>

        <div className="max-w-7xl mx-auto px-4 w-full py-20">
          <div className="max-w-2xl animate-fadeInUp">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(244,196,48,0.15)', border: '1px solid rgba(244,196,48,0.3)',
              borderRadius: 4, padding: '6px 14px', marginBottom: 24,
              color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1.5px'
            }}>
              🎓 CBSE AFFILIATED · AFF. NO: 130372
            </div>

            <h1 style={{
              fontFamily: 'Georgia, serif', color: '#fff',
              fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 700,
              lineHeight: 1.15, marginBottom: 8
            }}>
              Montfort School
            </h1>
            <h2 style={{
              color: 'var(--gold)', fontFamily: 'Georgia, serif',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)', fontWeight: 400,
              marginBottom: 24, letterSpacing: '1px'
            }}>
              Kadapa, Andhra Pradesh
            </h2>

            <p style={{
              color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem',
              lineHeight: 1.8, marginBottom: 36, maxWidth: 560
            }}>
              A co-educational CBSE school managed by the Brothers of St. Gabriel Educational Society,
              nurturing the whole person through academic excellence, Christian values, and
              compassionate service since 2012.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/enquiry" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                Apply for Admission
              </Link>
              <Link href="/about" className="btn-outline" style={{ fontSize: '1rem', padding: '12px 30px' }}>
                Discover Our School
              </Link>
            </div>

            <div style={{ marginTop: 36, display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
              {stats.map(s => (
                <div key={s.value}>
                  <div style={{ color: 'var(--gold)', fontFamily: 'Georgia, serif', fontSize: '1.8rem', fontWeight: 700 }}>{s.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div style={{
          position: 'absolute', bottom: -2, left: 0, right: 0,
        }}>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: '100%', height: 60, display: 'block' }}>
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#fff" />
          </svg>
        </div>
      </section>

      {/* ── MARQUEE NOTICE ── */}
      <div style={{ background: 'var(--gold)', padding: '10px 0', overflow: 'hidden' }}>
        <div style={{
          whiteSpace: 'nowrap',
          animation: 'marquee 30s linear infinite',
          display: 'inline-block',
          color: 'var(--navy)',
          fontWeight: 700,
          fontSize: '0.88rem',
        }}>
          🎓 Admissions Open 2026–27 – Limited Seats &nbsp;|&nbsp;
          📞 Call: +91 7995351591 &nbsp;|&nbsp;
          ✉ montfortschool.kadapa@gmail.com &nbsp;|&nbsp;
          🏆 CBSE Affiliation No: 130372 &nbsp;|&nbsp;
          👨‍🏫 CBSE Experienced Teachers Required – Send CV to montfortschool.kadapa@gmail.com &nbsp;|&nbsp;
          🌟 100% Board Results – Class 10 &nbsp;|&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(100vw); }
            to { transform: translateX(-100%); }
          }
        `}</style>
      </div>

      {/* ── WELCOME / PRINCIPAL MSG ── */}
      <section style={{ background: '#fff', padding: '80px 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 12 }}>
                WELCOME TO MONTFORT
              </div>
              <h2 className="section-heading" style={{ marginBottom: 24 }}>A Place Where<br />Every Child Shines</h2>
              <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 16 }}>
                Nestled on the scenic Bypass Road of Kadapa, surrounded by the Seshachala Forests,
                Montfort School offers an exceptional educational environment that blends academic
                rigour with spiritual values and holistic development.
              </p>
              <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 28 }}>
                Managed by the Brothers of St. Gabriel Educational Society, we are committed to the
                dignity and fullest development of the whole person — intellectually, spiritually,
                emotionally, and socially.
              </p>
              <blockquote style={{
                borderLeft: '4px solid var(--gold)', paddingLeft: 20,
                color: '#333', fontStyle: 'italic', lineHeight: 1.8, marginBottom: 28
              }}>
                "Our campus, our faculty, and our values work in harmony to nurture the treasure
                within each child."
                <br />
                <span style={{ fontStyle: 'normal', fontWeight: 700, fontSize: '0.85rem', color: 'var(--navy)' }}>
                  — Rev. Bro. P. Bala Swamy, Principal
                </span>
              </blockquote>
              <Link href="/about" className="btn-primary">Read More About Us</Link>
            </div>

            {/* Visual card */}
            <div style={{ position: 'relative' }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
                borderRadius: 12, padding: '40px 36px', color: '#fff',
              }} className="card-hover">
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>🏫</div>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', marginBottom: 12, color: '#fff' }}>
                  About Our Institution
                </h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {[
                    ['🎓', 'CBSE Affiliated Secondary School'],
                    ['📅', 'Established 2012'],
                    ['👨‍👩‍👧‍👦', 'Co-educational Day & Residential'],
                    ['🏛️', 'Brothers of St. Gabriel Society'],
                    ['📍', 'Bypass Road, Māmillapalle, Kadapa'],
                    ['✅', 'Grades: Nursery to Class 10'],
                    ['🌿', 'Serene campus near Seshachala Forests'],
                  ].map(([icon, text]) => (
                    <li key={text as string} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                      <span>{icon}</span>
                      <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.9rem' }}>{text as string}</span>
                    </li>
                  ))}
                </ul>
                <div style={{
                  marginTop: 20, padding: '12px 16px', borderRadius: 8,
                  background: 'rgba(244,196,48,0.15)', border: '1px solid rgba(244,196,48,0.3)',
                  color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 600
                }}>
                  🌟 4.7 / 5.0 Rating on Google · 39+ Reviews
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section style={{ background: 'var(--cream)', padding: '80px 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
              ACADEMICS
            </div>
            <h2 className="section-heading" style={{ margin: '0 auto' }}>Our Academic Programs</h2>
            <div style={{ width: 60, height: 4, background: 'var(--gold)', borderRadius: 2, margin: '10px auto 0' }} />
            <p style={{ color: '#666', marginTop: 16, maxWidth: 540, margin: '16px auto 0' }}>
              A comprehensive CBSE curriculum from early childhood through Class 10, designed for academic excellence and character development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((p, i) => (
              <div key={p.title} className="card-hover" style={{
                background: '#fff', borderRadius: 10, padding: '32px 24px',
                textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                borderTop: '4px solid var(--gold)',
                animationDelay: `${i * 0.1}s`
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>{p.icon}</div>
                <h3 style={{ fontFamily: 'Georgia, serif', color: 'var(--navy)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 10 }}>
                  {p.title}
                </h3>
                <p style={{ color: '#666', fontSize: '0.88rem', lineHeight: 1.75 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACILITIES ── */}
      <section style={{ background: '#fff', padding: '80px 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
              CAMPUS LIFE
            </div>
            <h2 className="section-heading" style={{ margin: '0 auto' }}>World-Class Facilities</h2>
            <div style={{ width: 60, height: 4, background: 'var(--gold)', borderRadius: 2, margin: '10px auto 0' }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map(f => (
              <div key={f.name} className="card-hover" style={{
                display: 'flex', gap: 16, alignItems: 'flex-start',
                background: '#f8f9fc', borderRadius: 10, padding: '24px 20px',
                border: '1px solid #e8eaf0'
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 10, flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem'
                }}>{f.icon}</div>
                <div>
                  <h4 style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: 6 }}>{f.name}</h4>
                  <p style={{ color: '#666', fontSize: '0.88rem', lineHeight: 1.65 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS & EVENTS ── */}
      <section style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)', padding: '80px 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* News */}
            <div>
              <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
                LATEST NEWS
              </div>
              <h2 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2rem', marginBottom: 28 }}>
                News & Events
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {news.map(n => (
                  <div key={n.title} style={{
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                    background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: '16px 18px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(244,196,48,0.08)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}>
                    <div style={{
                      flexShrink: 0, background: 'var(--gold)', color: 'var(--navy)',
                      padding: '4px 10px', borderRadius: 4, fontSize: '0.72rem', fontWeight: 700, marginTop: 2
                    }}>{n.date}</div>
                    <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', lineHeight: 1.6 }}>{n.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{
                background: 'rgba(244,196,48,0.1)', border: '1px solid rgba(244,196,48,0.25)',
                borderRadius: 12, padding: '40px 32px', textAlign: 'center'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>✝</div>
                <h3 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '1.6rem', marginBottom: 12 }}>
                  Admissions Open 2026–27
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, marginBottom: 28 }}>
                  Secure your child's future at Montfort School, Kadapa.
                  Limited seats available for Nursery through Class 10.
                  Join our family of learners today.
                </p>
                <Link href="/enquiry" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 32px', display: 'inline-block' }}>
                  Apply Now →
                </Link>
                <div style={{ marginTop: 20, color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                  Call: +91 7995351591
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS ── */}
      <section style={{ background: 'var(--cream)', padding: '60px 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: '/about', icon: '🏫', label: 'About Us' },
              { href: '/library', icon: '📚', label: 'Library' },
              { href: '/gallery', icon: '🖼️', label: 'Gallery' },
              { href: '/testimonials', icon: '💬', label: 'Testimonials' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="card-hover" style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: 10, padding: '28px 20px', background: '#fff', borderRadius: 10,
                textAlign: 'center', textDecoration: 'none',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid #e8eaf0'
              }}>
                <span style={{ fontSize: '2.2rem' }}>{item.icon}</span>
                <span style={{ color: 'var(--navy)', fontWeight: 700, fontSize: '0.95rem' }}>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section style={{ background: '#fff', padding: '60px 0' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-heading" style={{ margin: '0 auto' }}>Find Us</h2>
            <div style={{ width: 60, height: 4, background: 'var(--gold)', borderRadius: 2, margin: '10px auto 0' }} />
            <p style={{ color: '#666', marginTop: 12 }}>Bypass Road, Near New RIMS, Māmillapalle, Kadapa – 516002</p>
          </div>
          <div style={{ borderRadius: 12, overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.8!2d78.8!3d14.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb14!2sMontfort+School+Kadapa!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="400"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Montfort School Location"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
