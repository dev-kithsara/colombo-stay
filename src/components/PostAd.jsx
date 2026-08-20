import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaTag, FaAlignLeft, FaHome, FaCheckCircle } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

const AMENITIES = [
  { id: 'wifi',     label: 'WiFi',         emoji: '📶' },
  { id: 'ac',       label: 'AC',           emoji: '❄️' },
  { id: 'meals',    label: 'Meals',        emoji: '🍽️' },
  { id: 'hotwater', label: 'Hot Water',    emoji: '🚿' },
  { id: 'parking',  label: 'Parking',      emoji: '🅿️' },
  { id: 'security', label: 'Security',     emoji: '🔒' },
  { id: 'tv',       label: 'TV',           emoji: '📺' },
  { id: 'washer',   label: 'Washing Machine', emoji: '🫧' },
];

const STEPS = ['Basic Info', 'Amenities & Description', 'Review & Submit'];

export default function PostAd({ onBack, onAdPosted }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: '', location: '', price: '', type: 'Gents', contact: '', description: '',
  });
  const [amenities, setAmenities]   = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess]       = useState(false);
  const [error, setError]           = useState('');

  function handleChange(e) {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  }

  function toggleAmenity(id) {
    setAmenities(p => p.includes(id) ? p.filter(a => a !== id) : [...p, id]);
  }

  function nextStep(e) {
    e.preventDefault();
    if (step === 0) {
      if (!form.title || !form.location || !form.price || !form.contact) {
        setError('Please fill in all required fields.'); return;
      }
    }
    setError('');
    setStep(s => Math.min(s + 1, 2));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true); setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/boardings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('colomboStayAdminToken') || ''}`,
        },
        body: JSON.stringify({
          title:       form.title,
          location:    form.location,
          price:       Number(form.price),
          type:        form.type,
          amenities,
          phone:       form.contact,
          description: form.description,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => { onAdPosted ? onAdPosted() : navigate('/'); }, 2000);
      } else {
        setError(data.message || 'Failed to post. Please try again.');
      }
    } catch {
      setError('Cannot connect to server. Is the backend running on port 5000?');
    } finally { setSubmitting(false); }
  }

  // ── Success screen ──
  if (success) return (
    <div className="cartoon-post-ad flex items-center justify-center px-4">
      <div className="cartoon-post-card bg-white rounded-3xl shadow-xl p-12 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaCheckCircle className="text-green-500 text-4xl" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Posted Successfully!</h2>
        <p className="text-gray-500 text-sm mb-6">
          Your boarding house has been listed. Redirecting to home...
        </p>
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div className="bg-green-500 h-1.5 rounded-full animate-pulse w-3/4"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="cartoon-post-ad min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Back */}
        <button
          onClick={onBack || (() => navigate('/'))}
          className="cartoon-post-back flex items-center gap-2 text-gray-500 hover:text-blue-600 text-sm font-medium mb-6 transition-colors"
        >
          ← Back to Listings
        </button>

        {/* Card */}
        <div className="cartoon-post-card bg-white rounded-3xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="cartoon-post-header bg-gradient-to-r from-blue-600 to-cyan-500 px-8 pt-8 pb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <FaHome className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Post Your Boarding House</h1>
                <p className="text-blue-100 text-xs">Free listing · Reach thousands of tenants</p>
              </div>
            </div>

            {/* Step progress */}
            <div className="flex items-center gap-0">
              {STEPS.map((s, i) => (
                <React.Fragment key={i}>
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      i < step  ? 'bg-white text-blue-600' :
                      i === step ? 'bg-white text-blue-600 ring-4 ring-white/30' :
                                   'bg-white/20 text-white/60'
                    }`}>
                      {i < step ? '✓' : i + 1}
                    </div>
                    <span className="text-white/70 text-xs mt-1 hidden sm:block">{s}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 mb-4 rounded transition-all ${i < step ? 'bg-white' : 'bg-white/20'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Form body */}
          <div className="cartoon-post-body px-8 py-8">
            {error && (
              <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                ⚠️ {error}
              </div>
            )}

            {/* ── Step 0: Basic Info ── */}
            {step === 0 && (
              <form onSubmit={nextStep} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Listing Title *
                  </label>
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 bg-gray-50 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                    <FaHome className="text-gray-300" />
                    <input
                      type="text" name="title" value={form.title} onChange={handleChange}
                      placeholder="e.g., Modern Studio for Students"
                      className="flex-1 py-3.5 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Location *
                  </label>
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 bg-gray-50 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                    <FaMapMarkerAlt className="text-gray-300" />
                    <input
                      type="text" name="location" value={form.location} onChange={handleChange}
                      placeholder="e.g., Colombo 04, Bambalapitiya"
                      className="flex-1 py-3.5 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Monthly Rent (LKR) *
                    </label>
                    <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 bg-gray-50 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                      <FaTag className="text-gray-300" />
                      <input
                        type="number" name="price" value={form.price} onChange={handleChange}
                        placeholder="e.g., 15000" min="0"
                        className="flex-1 py-3.5 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Room Type *
                    </label>
                    <select
                      name="type" value={form.type} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3.5 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="Gents">Gents Only</option>
                      <option value="Ladies">Ladies Only</option>
                      <option value="Both">Gents & Ladies</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Contact Number *
                  </label>
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 bg-gray-50 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                    <FaPhone className="text-gray-300" />
                    <input
                      type="tel" name="contact" value={form.contact} onChange={handleChange}
                      placeholder="e.g., 071-1234567"
                      className="flex-1 py-3.5 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all hover:shadow-lg active:scale-95"
                >
                  Continue → Amenities
                </button>
              </form>
            )}

            {/* ── Step 1: Amenities & Description ── */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Amenities (select all that apply)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {AMENITIES.map(a => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAmenity(a.id)}
                        className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 text-xs font-semibold transition-all duration-200 ${
                          amenities.includes(a.id)
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-blue-300'
                        }`}
                      >
                        <span className="text-xl">{a.emoji}</span>
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Description
                  </label>
                  <div className="border border-gray-200 rounded-xl bg-gray-50 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                    <div className="flex items-start gap-3 px-4 pt-3.5">
                      <FaAlignLeft className="text-gray-300 mt-0.5" />
                      <textarea
                        name="description" value={form.description} onChange={handleChange}
                        rows="4"
                        placeholder="Describe your boarding house — facilities, house rules, nearby landmarks..."
                        className="flex-1 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-sm resize-none pb-3.5"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="flex-1 border border-gray-200 text-gray-600 font-semibold py-3.5 rounded-xl hover:bg-gray-50 transition-all text-sm"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all text-sm"
                  >
                    Preview →
                  </button>
                </div>
              </div>
            )}

            {/* ── Step 2: Review & Submit ── */}
            {step === 2 && (
              <div className="space-y-6">
                <h3 className="font-bold text-gray-800 text-base">Review Your Listing</h3>

                {/* Preview card */}
                <div className="cartoon-post-preview border border-gray-200 rounded-2xl p-5 bg-gray-50 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-gray-800">{form.title || '—'}</p>
                      <p className="text-gray-400 text-sm mt-0.5">{form.location || '—'}</p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      form.type === 'Gents' ? 'bg-blue-100 text-blue-700' :
                      form.type === 'Ladies' ? 'bg-pink-100 text-pink-700' :
                      'bg-green-100 text-green-700'
                    }`}>{form.type}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Monthly Rent</span>
                    <span className="font-bold text-blue-700">Rs. {Number(form.price || 0).toLocaleString()}/mo</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Contact</span>
                    <span className="font-medium text-gray-700">{form.contact}</span>
                  </div>
                  {amenities.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-200">
                      {amenities.map(id => {
                        const a = AMENITIES.find(x => x.id === id);
                        return a ? (
                          <span key={id} className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">
                            {a.emoji} {a.label}
                          </span>
                        ) : null;
                      })}
                    </div>
                  )}
                  {form.description && (
                    <p className="text-xs text-gray-500 pt-2 border-t border-gray-200 leading-relaxed">{form.description}</p>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 border border-gray-200 text-gray-600 font-semibold py-3.5 rounded-xl hover:bg-gray-50 transition-all text-sm"
                  >
                    ← Edit
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className={`flex-1 font-bold py-3.5 rounded-xl transition-all text-sm text-white ${
                      submitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:shadow-lg active:scale-95'
                    }`}
                  >
                    {submitting ? '⏳ Posting...' : '🚀 Publish Listing'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
