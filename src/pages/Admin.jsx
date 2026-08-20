import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaSignOutAlt, FaTrash, FaPlus, FaSyncAlt } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API_BASE_URL } from '../config/api';

const API = API_BASE_URL;

export default function Admin() {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem('colomboStayAdminToken') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadListings() {
    setLoading(true);
    try {
      const response = await fetch(`${API}/boardings`);
      const data = await response.json();
      setHouses(data.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (token) loadListings(); }, [token]);

  async function login(event) {
    event.preventDefault();
    setMessage('');
    const response = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!response.ok) return setMessage(data.message || 'Could not sign in');
    localStorage.setItem('colomboStayAdminToken', data.token);
    setToken(data.token);
  }

  async function removeListing(house) {
    if (!window.confirm(`Delete "${house.title}"? This cannot be undone.`)) return;
    const response = await fetch(`${API}/boardings/${house._id}`, {
      method: 'DELETE', headers: { Authorization: `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) return setMessage(data.message || 'Could not delete listing');
    setHouses((current) => current.filter((item) => item._id !== house._id));
  }

  function logout() {
    localStorage.removeItem('colomboStayAdminToken');
    setToken(''); setHouses([]); setMessage('');
  }

  return (
    <div className="cartoon-app">
      <Navbar />
      <main className="cartoon-page-surface px-4">
        <div className="max-w-5xl mx-auto">
          {!token ? (
            <section className="cartoon-form max-w-md mx-auto p-8">
              <div className="w-12 h-12 rounded-lg bg-amber-200 border-2 border-[var(--ink)] flex items-center justify-center mb-5"><FaLock /></div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Login</h1>
              <p className="text-gray-500 mb-6">Manage ColomboStay listings securely.</p>
              {message && <p className="mb-4 rounded-lg border-2 border-red-700 bg-red-50 p-3 text-sm text-red-700">{message}</p>}
              <form onSubmit={login} className="space-y-4">
                <input className="w-full px-4 py-3" type="email" placeholder="Admin email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                <input className="w-full px-4 py-3" type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                <button className="cartoon-button-primary w-full py-3 font-bold" type="submit">Sign In</button>
              </form>
            </section>
          ) : (
            <section>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
                <div>
                  <p className="cartoon-eyebrow text-sm font-bold uppercase">Control Room</p>
                  <h1 className="text-3xl font-bold">Listing Management</h1>
                  <p className="text-gray-500 mt-1">{houses.length} listings currently in the database.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button onClick={loadListings} className="cartoon-filter cartoon-filter-inactive px-4 py-2"><FaSyncAlt className={loading ? 'animate-spin' : ''} /></button>
                  <button onClick={() => navigate('/post-ad')} className="cartoon-button-primary inline-flex items-center gap-2 px-4 py-2"><FaPlus /> Add Listing</button>
                  <button onClick={logout} className="cartoon-filter cartoon-filter-inactive inline-flex items-center gap-2 px-4 py-2"><FaSignOutAlt /> Log Out</button>
                </div>
              </div>
              {message && <p className="mb-4 rounded-lg border-2 border-red-700 bg-red-50 p-3 text-sm text-red-700">{message}</p>}
              <div className="cartoon-form overflow-x-auto p-0">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[var(--yellow)] border-b-2 border-[var(--ink)]">
                    <tr><th className="p-4">Listing</th><th className="p-4">Location</th><th className="p-4">Type</th><th className="p-4">Rent</th><th className="p-4 text-right">Action</th></tr>
                  </thead>
                  <tbody>
                    {houses.map((house) => (
                      <tr className="border-b border-stone-200" key={house._id}>
                        <td className="p-4 font-bold">{house.title}</td><td className="p-4">{house.location}</td><td className="p-4">{house.type}</td><td className="p-4">Rs. {Number(house.price).toLocaleString()}</td>
                        <td className="p-4 text-right"><button onClick={() => removeListing(house)} className="cartoon-filter border-red-700 bg-red-50 px-3 py-2 text-red-700" title="Delete listing"><FaTrash /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
