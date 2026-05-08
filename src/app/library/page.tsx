const books = [
  { category: 'Literature & Fiction', count: '800+', icon: '📖' },
  { category: 'Science & Technology', count: '600+', icon: '🔬' },
  { category: 'History & Social Studies', count: '450+', icon: '🌏' },
  { category: 'Mathematics', count: '300+', icon: '📐' },
  { category: 'Reference & Encyclopaedias', count: '200+', icon: '📚' },
  { category: 'Magazines & Periodicals', count: '50+ titles', icon: '📰' },
  { category: 'Children & Storybooks', count: '700+', icon: '🧸' },
  { category: 'CBSE Textbooks & Guides', count: '500+', icon: '🎒' },
]

const rules = [
  'Maintain silence in the library at all times.',
  'Handle books with care — no writing, folding, or tearing.',
  'Books may be borrowed for up to 14 days with valid school ID.',
  'A maximum of 2 books may be borrowed at a time.',
  'Damaged or lost books must be replaced or compensated.',
  'Mobile phones must be switched off inside the library.',
  'Food and beverages are strictly prohibited.',
  'Return books on time to avoid a late return fee.',
]

export default function LibraryPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)',
        padding: '80px 0 60px', textAlign: 'center'
      }}>
        <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
          KNOWLEDGE HUB
        </div>
        <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.8rem', marginBottom: 12 }}>
          School Library
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 500, margin: '0 auto' }}>
          A world of knowledge awaits — over 5,000 books, periodicals, and digital resources.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div>
            <h2 className="section-heading" style={{ marginBottom: 20 }}>Our Library</h2>
            <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 16 }}>
              The Montfort School Library is a vibrant learning hub designed to cultivate a love of reading
              and independent inquiry in every student. Our well-stocked shelves and comfortable reading
              environment make it a favourite destination for students of all grades.
            </p>
            <p style={{ color: '#555', lineHeight: 1.85, marginBottom: 28 }}>
              From classic literature to the latest CBSE reference materials, our collection is
              carefully curated to support both curriculum needs and personal intellectual growth.
              The library is open to all students and faculty from Monday to Saturday.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {[['5,000+', 'Books'], ['50+', 'Magazines'], ['Mon–Sat', 'Open']].map(([v, l]) => (
                <div key={l} style={{
                  background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
                  borderRadius: 8, padding: '20px', textAlign: 'center'
                }}>
                  <div style={{ color: 'var(--gold)', fontFamily: 'Georgia, serif', fontSize: '1.4rem', fontWeight: 700 }}>{v}</div>
                  <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.78rem', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            background: '#f8f9fc', borderRadius: 12, padding: '32px',
            border: '1px solid #e8eaf0'
          }}>
            <h3 style={{ fontFamily: 'Georgia, serif', color: 'var(--navy)', fontSize: '1.2rem', marginBottom: 20 }}>
              📋 Library Timings
            </h3>
            {[
              ['Monday – Friday', '8:00 AM – 4:30 PM'],
              ['Saturday', '9:00 AM – 1:00 PM'],
              ['Sunday & Holidays', 'Closed'],
            ].map(([day, time]) => (
              <div key={day} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '12px 0', borderBottom: '1px solid #e8eaf0', fontSize: '0.9rem'
              }}>
                <span style={{ color: '#555', fontWeight: 600 }}>{day}</span>
                <span style={{ color: 'var(--navy)', fontWeight: 700 }}>{time}</span>
              </div>
            ))}
            <div style={{
              marginTop: 20, background: 'rgba(244,196,48,0.1)',
              border: '1px solid rgba(244,196,48,0.3)', borderRadius: 8,
              padding: '14px', fontSize: '0.88rem', color: '#666'
            }}>
              📌 Students must carry their school ID card to borrow books.
            </div>
          </div>
        </div>

        {/* Collection */}
        <h2 className="section-heading" style={{ marginBottom: 30 }}>Our Collection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {books.map(b => (
            <div key={b.category} style={{
              background: '#fff', borderRadius: 10, padding: '24px 20px',
              border: '1px solid #e8eaf0', textAlign: 'center',
              boxShadow: '0 2px 12px rgba(0,0,0,0.05)', borderTop: '3px solid var(--gold)'
            }}
            className="card-hover">
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>{b.icon}</div>
              <div style={{ color: 'var(--gold)', fontFamily: 'Georgia, serif', fontSize: '1.3rem', fontWeight: 700 }}>{b.count}</div>
              <div style={{ color: 'var(--navy)', fontWeight: 600, fontSize: '0.85rem', marginTop: 6 }}>{b.category}</div>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)', borderRadius: 12, padding: '40px' }}>
          <h3 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '1.4rem', marginBottom: 24 }}>
            📌 Library Rules & Regulations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {rules.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{
                  flexShrink: 0, width: 24, height: 24, borderRadius: '50%',
                  background: 'var(--gold)', color: 'var(--navy)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 700
                }}>{i + 1}</span>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', lineHeight: 1.6 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
