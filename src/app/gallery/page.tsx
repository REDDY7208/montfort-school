const galleryItems = [
  { emoji: '🏫', title: 'School Campus', desc: 'Our sprawling 35,000+ sq.m. campus on Bypass Road, Kadapa' },
  { emoji: '🔬', title: 'Science Lab', desc: 'State-of-the-art Physics, Chemistry & Biology laboratories' },
  { emoji: '💻', title: 'Computer Lab', desc: 'Modern computers with high-speed broadband for digital learning' },
  { emoji: '📚', title: 'School Library', desc: 'Extensive collection of 5,000+ books and reference materials' },
  { emoji: '⚽', title: 'Sports Ground', desc: 'Spacious grounds for cricket, football, athletics and outdoor games' },
  { emoji: '🎨', title: 'Art & Craft', desc: 'Creative studio for painting, drawing and fine arts activities' },
  { emoji: '🎭', title: 'Annual Day', desc: 'Students showcasing talent in cultural programmes and performances' },
  { emoji: '🏆', title: 'Sports Day', desc: 'Annual sports day with inter-house competitions and awards' },
  { emoji: '🌿', title: 'Green Campus', desc: 'Scenic beauty of Seshachala Forests surrounds our campus' },
  { emoji: '🎒', title: 'Classrooms', desc: 'Smart, air-ventilated classrooms with interactive learning boards' },
  { emoji: '🎓', title: 'Graduation', desc: 'Class 10 board toppers celebrating their academic milestones' },
  { emoji: '🙏', title: 'Morning Assembly', desc: 'Daily assembly instilling discipline, values and community spirit' },
]

const categories = ['All', 'Campus', 'Labs', 'Events', 'Sports', 'Academics']

export default function GalleryPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)',
        padding: '80px 0 60px', textAlign: 'center'
      }}>
        <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
          CAMPUS LIFE
        </div>
        <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.8rem', marginBottom: 12 }}>
          Gallery
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 500, margin: '0 auto' }}>
          A glimpse into life at Montfort School — campus, events, achievements, and memories.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Filter tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 40, justifyContent: 'center' }}>
          {categories.map((cat, i) => (
            <div key={cat} style={{
              padding: '8px 20px', borderRadius: 50,
              background: i === 0 ? 'var(--navy)' : '#f0f1f5',
              color: i === 0 ? '#fff' : '#555',
              fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer',
              border: '1px solid', borderColor: i === 0 ? 'var(--navy)' : '#e0e2e8'
            }}>{cat}</div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {galleryItems.map((item, i) => (
            <div key={i} className="card-hover" style={{
              borderRadius: 10, overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              background: '#fff', border: '1px solid #e8eaf0'
            }}>
              {/* Image placeholder with emoji */}
              <div style={{
                height: 180,
                background: `linear-gradient(135deg, ${['#0a1628','#122040','#1a3060','#0d2044'][i % 4]} 0%, #1a3060 100%)`,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '4rem',
                position: 'relative', overflow: 'hidden'
              }}>
                <div style={{ opacity: 0.12, position: 'absolute', fontSize: '8rem' }}>{item.emoji}</div>
                <span style={{ position: 'relative', zIndex: 1 }}>{item.emoji}</span>
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                  height: 60
                }} />
              </div>
              <div style={{ padding: '14px 16px' }}>
                <h4 style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: 6, fontSize: '0.95rem' }}>
                  {item.title}
                </h4>
                <p style={{ color: '#777', fontSize: '0.82rem', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div style={{
          marginTop: 40, padding: '20px 24px', borderRadius: 8,
          background: 'linear-gradient(135deg, rgba(244,196,48,0.08) 0%, rgba(244,196,48,0.03) 100%)',
          border: '1px solid rgba(244,196,48,0.25)', textAlign: 'center'
        }}>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            📸 More photos coming soon. Visit our school or{' '}
            <a href="/enquiry" style={{ color: 'var(--gold)', fontWeight: 700 }}>schedule a campus tour</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
