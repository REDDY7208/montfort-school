export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)',
        padding: '80px 0 60px', textAlign: 'center'
      }}>
        <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
          OUR STORY
        </div>
        <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.8rem', marginBottom: 12 }}>About Us</h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 500, margin: '0 auto' }}>
          Learn about our history, values, and the Montfortian mission that shapes our school.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="section-heading" style={{ marginBottom: 20 }}>Our Mission & History</h2>
            <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 16 }}>
              Founded in 2012 by the Brothers of St. Gabriel Educational Society, Montfort School Kadapa is
              an independent, co-educational day cum residential school. We are proudly affiliated to the
              Central Board of Secondary Education (CBSE), New Delhi, with Affiliation Number 130372.
            </p>
            <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 16 }}>
              Set on an expansive 35,086 sq. metre campus on the outskirts of Kadapa City near RIMS,
              surrounded by the scenic beauty of Seshachala Forests, our school provides a serene and
              stimulating environment for children from Nursery through Grade 10.
            </p>
            <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 28 }}>
              We express our Catholic identity by witnessing and probing the Christian message as
              proclaimed through the Institute of Brothers of St. Gabriel. The school promotes intellectual
              exploration and is committed to the dignity and fullest development of the whole person.
            </p>

            <h3 style={{ fontFamily: 'Georgia, serif', color: 'var(--navy)', fontSize: '1.3rem', marginBottom: 16, marginTop: 32 }}>
              Core Values
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ['🎓', 'Academic Excellence', 'Pursuing the highest standards of teaching and learning.'],
                ['✝', 'Christian Values', 'Guided by the tradition of Brothers of St. Gabriel.'],
                ['🤝', 'Compassionate Service', 'Committed to justice, peace, and the common good.'],
                ['🌍', 'Global Citizenship', 'Preparing students for a diverse and changing world.'],
              ].map(([icon, title, desc]) => (
                <div key={title as string} style={{
                  padding: '20px', borderRadius: 8, background: '#f8f9fc',
                  border: '1px solid #e8eaf0', borderLeft: '4px solid var(--gold)'
                }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{icon}</div>
                  <h4 style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: 6 }}>{title as string}</h4>
                  <p style={{ color: '#666', fontSize: '0.88rem', lineHeight: 1.65 }}>{desc as string}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{
              background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
              borderRadius: 12, padding: '32px 24px', color: '#fff', marginBottom: 20
            }}>
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.2rem', marginBottom: 20, color: 'var(--gold)' }}>
                School at a Glance
              </h3>
              {[
                ['Founded', '2012'],
                ['Type', 'Co-educational'],
                ['Board', 'CBSE, New Delhi'],
                ['Affiliation', '130372'],
                ['Grades', 'Nursery – Class 10'],
                ['Medium', 'English'],
                ['Campus Area', '35,086 Sq. Metres'],
                ['Student-Teacher', '22:1'],
                ['School Code', '28203191612'],
              ].map(([k, v]) => (
                <div key={k} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)',
                  fontSize: '0.88rem'
                }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>{k}</span>
                  <span style={{ color: '#fff', fontWeight: 600, textAlign: 'right', maxWidth: '55%' }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{
              background: 'var(--gold)', borderRadius: 12, padding: '24px', textAlign: 'center'
            }}>
              <h4 style={{ color: 'var(--navy)', fontWeight: 700, fontSize: '1rem', marginBottom: 8 }}>
                Contact the Principal
              </h4>
              <p style={{ color: 'var(--navy)', fontSize: '0.9rem', marginBottom: 16 }}>
                Rev. Bro. P. Bala Swamy
              </p>
              <a href="tel:+917995351591" style={{
                display: 'block', background: 'var(--navy)', color: '#fff',
                padding: '10px', borderRadius: 6, fontWeight: 700, textDecoration: 'none',
                fontSize: '0.9rem', marginBottom: 8
              }}>
                📞 +91 7995351591
              </a>
              <a href="mailto:montfortschool.kadapa@gmail.com" style={{
                display: 'block', background: 'rgba(10,22,40,0.15)', color: 'var(--navy)',
                padding: '10px', borderRadius: 6, fontWeight: 600, textDecoration: 'none',
                fontSize: '0.78rem'
              }}>
                ✉ montfortschool.kadapa@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
