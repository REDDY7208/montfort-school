const testimonials = [
  {
    name: 'Priya Reddy',
    role: 'Parent of Class 8 student',
    rating: 5,
    text: "Montfort School has been transformative for my daughter. The teachers are genuinely caring, and the academic standards are excellent. She has grown both in confidence and knowledge since joining here.",
    year: '2024',
  },
  {
    name: 'Venkata Rao',
    role: 'Parent of Class 5 student',
    rating: 5,
    text: "The school's focus on values alongside academics is what sets it apart. My son loves going to school every day, and the teachers know each child personally. Truly a family atmosphere.",
    year: '2024',
  },
  {
    name: 'Lakshmidevi',
    role: 'Parent of Class 10 student',
    rating: 5,
    text: "My daughter scored excellent marks in her CBSE boards thanks to the dedicated faculty at Montfort. The regular parent-teacher meetings and transparent communication are great.",
    year: '2025',
  },
  {
    name: 'Srinivas Kumar',
    role: 'Parent of Class 3 student',
    rating: 5,
    text: "Excellent infrastructure, safe school buses, and the most caring teachers. The school has all the modern facilities and the co-curricular activities keep children engaged and active.",
    year: '2024',
  },
  {
    name: 'Anitha Mohan',
    role: 'Parent of Class 6 student',
    rating: 4,
    text: "We chose Montfort for its CBSE affiliation and the school's reputation in Kadapa. We are very happy with the progress our son has made. Highly recommend to other families.",
    year: '2023',
  },
  {
    name: 'Ramesh Naidu',
    role: 'Parent of two students',
    rating: 5,
    text: "Both my children attend Montfort and the consistent quality of education is remarkable. The principal and staff are very approachable. The annual day and sports events are beautifully organised.",
    year: '2025',
  },
  {
    name: 'Deepa Chowdary',
    role: 'Alumni, Class of 2022',
    rating: 5,
    text: "Montfort taught me not just subjects but life skills, values, and discipline. The Montfortian spirit of service and excellence prepared me well for junior college. I am proud to be an alumna.",
    year: '2022',
  },
  {
    name: 'Kishore Babu',
    role: 'Parent of Class 9 student',
    rating: 5,
    text: "The school keeps parents informed through their app and regular circulars. The academic rigour in Class 9 is just what my son needed. Excellent preparation for board exams.",
    year: '2025',
  },
]

const overallStats = [
  { value: '4.7', label: 'Average Google Rating' },
  { value: '39+', label: 'Online Reviews' },
  { value: '98%', label: 'Parent Satisfaction' },
  { value: '100%', label: 'Board Pass Rate' },
]

export default function TestimonialsPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)',
        padding: '80px 0 60px', textAlign: 'center'
      }}>
        <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
          WHAT PARENTS SAY
        </div>
        <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.8rem', marginBottom: 12 }}>
          Testimonials
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 500, margin: '0 auto' }}>
          Hear from the families who trust Montfort School with their children's education.
        </p>
      </div>

      {/* Stats */}
      <div style={{ background: 'var(--gold)', padding: '32px 0' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {overallStats.map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', fontWeight: 700, color: 'var(--navy)' }}>{s.value}</div>
                <div style={{ color: 'rgba(10,22,40,0.7)', fontSize: '0.8rem', fontWeight: 600, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card-hover" style={{
              background: '#fff', borderRadius: 12, padding: '28px 24px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              border: '1px solid #e8eaf0', position: 'relative'
            }}>
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: 16, right: 20,
                fontSize: '4rem', color: 'rgba(244,196,48,0.2)',
                fontFamily: 'Georgia, serif', lineHeight: 1
              }}>"</div>

              {/* Stars */}
              <div style={{ marginBottom: 12 }}>
                {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                <span style={{ color: 'var(--gold)', fontSize: '1rem', letterSpacing: 2 }}></span>
              </div>
              <div style={{ color: 'var(--gold)', fontSize: '1rem', letterSpacing: 2, marginBottom: 12 }}>
                {'★'.repeat(t.rating)}
              </div>

              <p style={{ color: '#555', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: 20, position: 'relative', zIndex: 1 }}>
                "{t.text}"
              </p>

              <div style={{
                display: 'flex', alignItems: 'center', gap: 12,
                borderTop: '1px solid #f0f1f5', paddingTop: 16
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: 700, fontSize: '1rem',
                  fontFamily: 'Georgia, serif'
                }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div style={{ color: 'var(--navy)', fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ color: '#888', fontSize: '0.78rem' }}>{t.role}</div>
                </div>
                <div style={{
                  marginLeft: 'auto', background: '#f8f9fc', borderRadius: 4,
                  padding: '3px 8px', color: '#999', fontSize: '0.72rem', fontWeight: 600
                }}>{t.year}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          marginTop: 60, background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
          borderRadius: 12, padding: '48px', textAlign: 'center'
        }}>
          <h3 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '1.8rem', marginBottom: 12 }}>
            Ready to Be Part of the Montfort Family?
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 500, margin: '0 auto 28px', lineHeight: 1.75 }}>
            Join hundreds of satisfied families who have trusted Montfort School, Kadapa
            with their children's future. Admissions are now open for 2026–27.
          </p>
          <a href="/enquiry" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 36px' }}>
            Submit an Enquiry →
          </a>
        </div>
      </div>
    </div>
  )
}
