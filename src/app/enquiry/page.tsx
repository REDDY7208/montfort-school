'use client'
import { useState } from 'react'

const grades = [
  'Nursery', 'LKG (Lower KG)', 'UKG (Upper KG)',
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'
]

export default function EnquiryPage() {
  const [form, setForm] = useState({
    parentName: '', phone: '', email: '',
    studentName: '', grade: '', dob: '',
    address: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.parentName.trim()) e.parentName = 'Parent name is required'
    if (!form.phone.match(/^\d{10}$/)) e.phone = 'Enter a valid 10-digit mobile number'
    if (form.email && !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email'
    if (!form.studentName.trim()) e.studentName = "Student's name is required"
    if (!form.grade) e.grade = 'Please select a grade'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setSubmitted(true)
  }

  const Field = ({ label, name, type = 'text', placeholder, required = false }: any) => (
    <div>
      <label style={{ display: 'block', color: '#333', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
        {label} {required && <span style={{ color: 'red' }}>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={(form as any)[name]}
        onChange={e => { setForm(f => ({ ...f, [name]: e.target.value })); setErrors(er => ({ ...er, [name]: '' })) }}
        style={{
          width: '100%', padding: '10px 14px', borderRadius: 6, fontSize: '0.9rem',
          border: `1px solid ${errors[name] ? '#e53e3e' : '#d0d4dc'}`,
          outline: 'none', color: '#333', background: '#fff'
        }}
      />
      {errors[name] && <div style={{ color: '#e53e3e', fontSize: '0.78rem', marginTop: 4 }}>{errors[name]}</div>}
    </div>
  )

  if (submitted) {
    return (
      <div>
        <div style={{
          background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)',
          padding: '80px 0 60px', textAlign: 'center'
        }}>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.8rem' }}>Enquiry Received!</h1>
        </div>
        <div style={{ maxWidth: 600, margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: 20 }}>✅</div>
          <h2 style={{ fontFamily: 'Georgia, serif', color: 'var(--navy)', fontSize: '1.8rem', marginBottom: 16 }}>
            Thank You, {form.parentName}!
          </h2>
          <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 28 }}>
            We have received your admission enquiry for <strong>{form.studentName}</strong>.
            Our admissions team will contact you at <strong>{form.phone}</strong> within 24–48 hours.
          </p>
          <div style={{
            background: 'var(--cream)', borderRadius: 10, padding: '24px',
            border: '1px solid rgba(244,196,48,0.3)', marginBottom: 28
          }}>
            <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.7 }}>
              📞 For immediate queries, call us at <strong>+91 7995351591</strong><br />
              ✉ Email: <strong>montfortschool.kadapa@gmail.com</strong>
            </p>
          </div>
          <button onClick={() => { setSubmitted(false); setForm({ parentName: '', phone: '', email: '', studentName: '', grade: '', dob: '', address: '', message: '' }) }}
            className="btn-primary">Submit Another Enquiry</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3060 100%)',
        padding: '80px 0 60px', textAlign: 'center'
      }}>
        <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: 8 }}>
          ADMISSIONS 2026–27
        </div>
        <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.8rem', marginBottom: 12 }}>
          Admission Enquiry
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 500, margin: '0 auto' }}>
          Fill in the form below and our team will reach out to guide you through the admissions process.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <div style={{
              background: '#fff', borderRadius: 12, padding: '40px',
              boxShadow: '0 4px 30px rgba(0,0,0,0.08)', border: '1px solid #e8eaf0'
            }}>
              <h2 style={{ fontFamily: 'Georgia, serif', color: 'var(--navy)', fontSize: '1.5rem', marginBottom: 28 }}>
                Enquiry Form
              </h2>

              <div style={{ background: 'rgba(244,196,48,0.08)', border: '1px solid rgba(244,196,48,0.25)', borderRadius: 8, padding: '12px 16px', marginBottom: 28, fontSize: '0.85rem', color: '#666' }}>
                🎓 Admissions are open for Nursery to Class 10. Limited seats available — apply early!
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.9rem', paddingBottom: 8, borderBottom: '2px solid #f0f1f5' }}>
                  Parent / Guardian Details
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Parent / Guardian Name" name="parentName" placeholder="e.g. Ramesh Reddy" required />
                  <Field label="Mobile Number" name="phone" type="tel" placeholder="10-digit mobile" required />
                </div>
                <Field label="Email Address" name="email" type="email" placeholder="your@email.com" />

                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.9rem', paddingBottom: 8, borderBottom: '2px solid #f0f1f5', marginTop: 10 }}>
                  Student Details
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Student's Name" name="studentName" placeholder="Full name" required />
                  <div>
                    <label style={{ display: 'block', color: '#333', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                      Grade Applying For <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                      value={form.grade}
                      onChange={e => { setForm(f => ({ ...f, grade: e.target.value })); setErrors(er => ({ ...er, grade: '' })) }}
                      style={{
                        width: '100%', padding: '10px 14px', borderRadius: 6, fontSize: '0.9rem',
                        border: `1px solid ${errors.grade ? '#e53e3e' : '#d0d4dc'}`,
                        color: form.grade ? '#333' : '#999', background: '#fff'
                      }}>
                      <option value="">Select grade</option>
                      {grades.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                    {errors.grade && <div style={{ color: '#e53e3e', fontSize: '0.78rem', marginTop: 4 }}>{errors.grade}</div>}
                  </div>
                </div>

                <Field label="Date of Birth" name="dob" type="date" />
                <Field label="Residential Address" name="address" placeholder="Area, City" />

                <div>
                  <label style={{ display: 'block', color: '#333', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                    Additional Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Any specific questions or requirements..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{
                      width: '100%', padding: '10px 14px', borderRadius: 6, fontSize: '0.9rem',
                      border: '1px solid #d0d4dc', outline: 'none', resize: 'vertical',
                      color: '#333', background: '#fff', fontFamily: 'inherit'
                    }}
                  />
                </div>

                <button onClick={handleSubmit} className="btn-primary"
                  style={{ padding: '14px', fontSize: '1rem', border: 'none', width: '100%', cursor: 'pointer' }}>
                  Submit Admission Enquiry →
                </button>
              </div>
            </div>
          </div>

          {/* Contact Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--navy) 0%, #1a3060 100%)',
              borderRadius: 12, padding: '28px 24px', color: '#fff'
            }}>
              <h3 style={{ fontFamily: 'Georgia, serif', color: 'var(--gold)', fontSize: '1.1rem', marginBottom: 20 }}>
                Contact Admissions
              </h3>
              {[
                { icon: '📞', label: 'Phone', value: '+91 7995351591', href: 'tel:+917995351591' },
                { icon: '✉', label: 'Email', value: 'montfortschool.kadapa@gmail.com', href: 'mailto:montfortschool.kadapa@gmail.com' },
              ].map(c => (
                <a key={c.label} href={c.href} style={{
                  display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16,
                  padding: '12px', borderRadius: 8, background: 'rgba(255,255,255,0.06)',
                  textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}>
                  <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{c.icon}</span>
                  <div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem' }}>{c.label}</div>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.85rem', marginTop: 2, wordBreak: 'break-all' }}>{c.value}</div>
                  </div>
                </a>
              ))}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16, marginTop: 4 }}>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.78rem', marginBottom: 6 }}>📍 Address</div>
                <div style={{ color: '#fff', fontSize: '0.85rem', lineHeight: 1.7 }}>
                  Bypass Road, Near New RIMS,<br />
                  Opp. YSR Sports School,<br />
                  Māmillapalle, Kadapa – 516002
                </div>
              </div>
            </div>

            <div style={{
              background: 'var(--gold)', borderRadius: 12, padding: '24px'
            }}>
              <h4 style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: 12 }}>Office Hours</h4>
              {[
                ['Monday – Friday', '8:00 AM – 4:30 PM'],
                ['Saturday', '9:00 AM – 1:00 PM'],
                ['Sunday', 'Closed'],
              ].map(([d, t]) => (
                <div key={d} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(10,22,40,0.1)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'rgba(10,22,40,0.7)' }}>{d}</span>
                  <span style={{ color: 'var(--navy)', fontWeight: 700 }}>{t}</span>
                </div>
              ))}
            </div>

            <div style={{
              background: '#f8f9fc', borderRadius: 12, padding: '20px',
              border: '1px solid #e8eaf0', fontSize: '0.85rem', color: '#555', lineHeight: 1.75
            }}>
              <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>📋 Admission Process</div>
              {['Fill enquiry form', 'School contacts you', 'Campus visit & interaction', 'Document submission', 'Fee payment & admission confirmed'].map((step, i) => (
                <div key={step} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                    background: 'var(--navy)', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.65rem', fontWeight: 700
                  }}>{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
