import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaChartBar, FaEdit, FaEye, FaEyeSlash, FaLock, FaPlus,
  FaSignOutAlt, FaSyncAlt, FaTrash, FaUsers
} from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API_BASE_URL } from '../config/api';

const EMPTY_LISTING = { title: '', location: '', price: '', type: 'Gents', phone: '', description: '', image: '', status: 'active' };

function authHeaders(token) {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };
}

export default function Admin() {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem('colomboStayAdminToken') || '');
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboard, setDashboard] = useState(null);
  const [houses, setHouses] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [listingForm, setListingForm] = useState(EMPTY_LISTING);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });

  async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: { ...authHeaders(token), ...(options.headers || {}) }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  }

  async function loadAdminData() {
    setLoading(true);
    try {
      const [profile, stats, listingData, userData] = await Promise.all([
        request('/auth/me'), request('/admin/dashboard'), request('/boardings/admin/all'), request('/admin/users')
      ]);
      setUser(profile.user);
      setDashboard(stats.data);
      setHouses((listingData.data || []).map((house) => ({ ...house, status: house.status || 'active' })));
      setUsers((userData.data || []).map((account) => ({ ...account, isActive: account.isActive !== false })));
      setMessage('');
    } catch (error) {
      setMessage(error.message);
      if (error.message.includes('session') || error.message.includes('Admin')) logout();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (token) loadAdminData(); }, [token]);

  async function login(event) {
    event.preventDefault();
    setMessage('');
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not sign in');
      localStorage.setItem('colomboStayAdminToken', data.token);
      setUser(data.user); setToken(data.token);
    } catch (error) { setMessage(error.message); }
  }

  function logout() {
    localStorage.removeItem('colomboStayAdminToken');
    setToken(''); setUser(null); setHouses([]); setUsers([]); setDashboard(null);
  }

  function startEdit(house) {
    setEditingListing(house._id);
    setListingForm({ ...EMPTY_LISTING, ...house, price: String(house.price || '') });
  }

  async function saveListing(event) {
    event.preventDefault();
    try {
      const data = await request(`/boardings/${editingListing}`, {
        method: 'PUT', body: JSON.stringify({ ...listingForm, price: Number(listingForm.price), amenities: listingForm.amenities || [] })
      });
      setHouses((current) => current.map((house) => house._id === data.data._id ? data.data : house));
      setEditingListing(null); setListingForm(EMPTY_LISTING); setMessage('Listing updated successfully.');
      loadAdminData();
    } catch (error) { setMessage(error.message); }
  }

  async function updateStatus(house) {
    try {
      const status = house.status === 'hidden' ? 'active' : 'hidden';
      const data = await request(`/boardings/${house._id}`, { method: 'PUT', body: JSON.stringify({ status }) });
      setHouses((current) => current.map((item) => item._id === data.data._id ? data.data : item));
      setMessage(status === 'active' ? 'Listing is now visible to visitors.' : 'Listing is now hidden from visitors.');
      loadAdminData();
    } catch (error) { setMessage(error.message); }
  }

  async function removeListing(house) {
    if (!window.confirm(`Delete "${house.title}" permanently?`)) return;
    try {
      await request(`/boardings/${house._id}`, { method: 'DELETE' });
      setHouses((current) => current.filter((item) => item._id !== house._id));
      setMessage('Listing deleted.'); loadAdminData();
    } catch (error) { setMessage(error.message); }
  }

  async function createAdmin(event) {
    event.preventDefault();
    try {
      const data = await request('/admin/users', { method: 'POST', body: JSON.stringify(newUser) });
      setUsers((current) => [data.data, ...current]);
      setNewUser({ name: '', email: '', password: '' });
      setMessage('New admin account created.'); loadAdminData();
    } catch (error) { setMessage(error.message); }
  }

  async function toggleUser(target) {
    try {
      const data = await request(`/admin/users/${target._id}`, { method: 'PATCH', body: JSON.stringify({ isActive: !target.isActive }) });
      setUsers((current) => current.map((item) => item._id === data.data._id ? { ...item, ...data.data } : item));
      setMessage(data.data.isActive ? 'Admin account activated.' : 'Admin account deactivated.');
      loadAdminData();
    } catch (error) { setMessage(error.message); }
  }

  if (!token) return (
    <div className="cartoon-app"><Navbar /><main className="cartoon-page-surface px-4"><section className="cartoon-form max-w-md mx-auto p-8">
      <div className="w-12 h-12 rounded-lg bg-amber-200 border-2 border-[var(--ink)] flex items-center justify-center mb-5"><FaLock /></div>
      <h1 className="text-3xl font-bold mb-2">Admin Login</h1><p className="text-gray-500 mb-6">Securely manage ColomboStay.</p>
      {message && <p className="cartoon-admin-alert">{message}</p>}
      <form onSubmit={login} className="space-y-4"><input className="w-full px-4 py-3" type="email" placeholder="Admin email" value={email} onChange={(event) => setEmail(event.target.value)} required /><input className="w-full px-4 py-3" type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button className="cartoon-button-primary w-full py-3 font-bold" type="submit">Sign In</button></form>
    </section></main><Footer /></div>
  );

  const stats = dashboard || { totalListings: 0, activeListings: 0, hiddenListings: 0, adminUsers: 0, recentListings: [] };
  const tabs = [{ id: 'overview', label: 'Overview', icon: <FaChartBar /> }, { id: 'listings', label: 'Listings', icon: <FaEdit /> }, { id: 'users', label: 'Admin Users', icon: <FaUsers /> }];

  return (
    <div className="cartoon-app"><Navbar /><main className="cartoon-page-surface px-4"><div className="max-w-7xl mx-auto">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8"><div><p className="cartoon-eyebrow text-sm font-bold uppercase">Control Room</p><h1 className="text-3xl font-bold">Admin Dashboard</h1><p className="text-gray-500 mt-1">Signed in as {user?.name || 'Admin'}.</p></div><div className="flex gap-3"><button onClick={loadAdminData} className="cartoon-filter cartoon-filter-inactive px-4 py-2" title="Refresh data"><FaSyncAlt className={loading ? 'animate-spin' : ''} /></button><button onClick={logout} className="cartoon-filter cartoon-filter-inactive inline-flex items-center gap-2 px-4 py-2"><FaSignOutAlt /> Log Out</button></div></header>
      <nav className="cartoon-admin-tabs mb-7">{tabs.map((tab) => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={activeTab === tab.id ? 'is-active' : ''}>{tab.icon}{tab.label}</button>)}</nav>
      {message && <p className="cartoon-admin-alert mb-5">{message}</p>}

      {activeTab === 'overview' && <section><div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">{[
        ['Total Listings', stats.totalListings, 'All records'], ['Visible Listings', stats.activeListings, 'Shown publicly'], ['Hidden Listings', stats.hiddenListings, 'Need review'], ['Active Admins', stats.adminUsers, 'Can manage system']
      ].map(([label, value, note]) => <div key={label} className="cartoon-admin-stat"><p>{label}</p><strong>{value}</strong><span>{note}</span></div>)}</div><div className="cartoon-form p-0 overflow-hidden"><div className="p-5 border-b-2 border-[var(--ink)] bg-[var(--yellow)]"><h2 className="text-xl font-bold">Recent Listing Activity</h2></div><div className="divide-y divide-stone-200">{stats.recentListings.map((house) => <div key={house._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5"><div><p className="font-bold">{house.title}</p><p className="text-gray-500 text-sm">{house.location} · Rs. {Number(house.price).toLocaleString()}</p></div><span className={`cartoon-status ${house.status === 'active' ? 'is-active' : 'is-hidden'}`}>{house.status}</span></div>)}</div></div></section>}

      {activeTab === 'listings' && <section><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5"><div><h2 className="text-2xl font-bold">Listing Moderation</h2><p className="text-gray-500">Edit listing details or control public visibility.</p></div><button onClick={() => navigate('/post-ad')} className="cartoon-button-primary inline-flex items-center gap-2 px-4 py-2"><FaPlus /> Add Listing</button></div><div className="cartoon-form overflow-x-auto p-0"><table className="w-full min-w-[850px] text-left"><thead className="bg-[var(--yellow)] border-b-2 border-[var(--ink)]"><tr><th className="p-4">Listing</th><th className="p-4">Location</th><th className="p-4">Rent</th><th className="p-4">Visibility</th><th className="p-4 text-right">Actions</th></tr></thead><tbody>{houses.map((house) => <tr className="border-b border-stone-200" key={house._id}><td className="p-4 font-bold">{house.title}<span className="block text-sm font-normal text-gray-500">{house.type}</span></td><td className="p-4">{house.location}</td><td className="p-4">Rs. {Number(house.price).toLocaleString()}</td><td className="p-4"><span className={`cartoon-status ${house.status === 'active' ? 'is-active' : 'is-hidden'}`}>{house.status}</span></td><td className="p-4 text-right"><div className="flex justify-end gap-2"><button onClick={() => startEdit(house)} className="cartoon-filter cartoon-filter-inactive px-3 py-2" title="Edit listing"><FaEdit /></button><button onClick={() => updateStatus(house)} className="cartoon-filter cartoon-filter-inactive px-3 py-2" title={house.status === 'active' ? 'Hide listing' : 'Show listing'}>{house.status === 'active' ? <FaEyeSlash /> : <FaEye />}</button><button onClick={() => removeListing(house)} className="cartoon-filter border-red-700 bg-red-50 px-3 py-2 text-red-700" title="Delete listing"><FaTrash /></button></div></td></tr>)}</tbody></table></div></section>}

      {activeTab === 'users' && <section className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6"><form onSubmit={createAdmin} className="cartoon-form p-6 h-fit"><h2 className="text-2xl font-bold mb-2">Add Admin</h2><p className="text-gray-500 mb-5">Create a separate secure account for another administrator.</p><div className="space-y-4"><input className="w-full px-4 py-3" placeholder="Full name" value={newUser.name} onChange={(event) => setNewUser({ ...newUser, name: event.target.value })} required /><input className="w-full px-4 py-3" type="email" placeholder="Email address" value={newUser.email} onChange={(event) => setNewUser({ ...newUser, email: event.target.value })} required /><input className="w-full px-4 py-3" type="password" minLength="8" placeholder="Temporary password" value={newUser.password} onChange={(event) => setNewUser({ ...newUser, password: event.target.value })} required /><button className="cartoon-button-primary w-full py-3" type="submit"><FaPlus className="inline mr-2" />Create Admin</button></div></form><div className="cartoon-form overflow-x-auto p-0"><div className="p-5 border-b-2 border-[var(--ink)] bg-[var(--yellow)]"><h2 className="text-xl font-bold">Admin User Management</h2></div><table className="w-full min-w-[600px] text-left"><thead><tr><th className="p-4">Account</th><th className="p-4">Created</th><th className="p-4">Status</th><th className="p-4 text-right">Access</th></tr></thead><tbody>{users.map((account) => <tr className="border-t border-stone-200" key={account._id}><td className="p-4"><p className="font-bold">{account.name}</p><p className="text-sm text-gray-500">{account.email}</p></td><td className="p-4">{new Date(account.createdAt).toLocaleDateString()}</td><td className="p-4"><span className={`cartoon-status ${account.isActive ? 'is-active' : 'is-hidden'}`}>{account.isActive ? 'active' : 'disabled'}</span></td><td className="p-4 text-right"><button onClick={() => toggleUser(account)} className="cartoon-filter cartoon-filter-inactive px-3 py-2">{account.isActive ? 'Disable' : 'Enable'}</button></td></tr>)}</tbody></table></div></section>}

      {editingListing && <div className="cartoon-admin-modal"><form onSubmit={saveListing} className="cartoon-form cartoon-admin-editor"><div className="flex items-start justify-between gap-3 mb-5"><div><h2 className="text-2xl font-bold">Edit Listing</h2><p className="text-gray-500">Update details and visibility.</p></div><button type="button" onClick={() => setEditingListing(null)} className="cartoon-filter cartoon-filter-inactive px-3 py-2">Close</button></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><input className="sm:col-span-2 px-4 py-3" placeholder="Title" value={listingForm.title} onChange={(event) => setListingForm({ ...listingForm, title: event.target.value })} required /><input className="sm:col-span-2 px-4 py-3" placeholder="Location" value={listingForm.location} onChange={(event) => setListingForm({ ...listingForm, location: event.target.value })} required /><input className="px-4 py-3" type="number" min="0" placeholder="Monthly rent" value={listingForm.price} onChange={(event) => setListingForm({ ...listingForm, price: event.target.value })} required /><select className="px-4 py-3" value={listingForm.type} onChange={(event) => setListingForm({ ...listingForm, type: event.target.value })}><option>Gents</option><option>Ladies</option><option>Both</option></select><input className="px-4 py-3" placeholder="Phone" value={listingForm.phone || ''} onChange={(event) => setListingForm({ ...listingForm, phone: event.target.value })} /><select className="px-4 py-3" value={listingForm.status} onChange={(event) => setListingForm({ ...listingForm, status: event.target.value })}><option value="active">Active (public)</option><option value="hidden">Hidden</option></select><input className="sm:col-span-2 px-4 py-3" placeholder="Image URL" value={listingForm.image || ''} onChange={(event) => setListingForm({ ...listingForm, image: event.target.value })} /><textarea className="sm:col-span-2 px-4 py-3" rows="4" placeholder="Description" value={listingForm.description || ''} onChange={(event) => setListingForm({ ...listingForm, description: event.target.value })} /></div><div className="flex justify-end gap-3 mt-5"><button type="button" onClick={() => setEditingListing(null)} className="cartoon-filter cartoon-filter-inactive px-4 py-2">Cancel</button><button className="cartoon-button-primary px-4 py-2" type="submit">Save Changes</button></div></form></div>}
    </div></main><Footer /></div>
  );
}
