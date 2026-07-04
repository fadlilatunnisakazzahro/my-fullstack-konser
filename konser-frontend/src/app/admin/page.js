'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Loader2, Trash2, PlusCircle, LayoutDashboard, Ticket, CalendarDays, UploadCloud, LogOut } from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '', artist: '', description: '', date: '', time: '', 
    venue: '', price: '', price_vip: '', total_tickets: '', image: null
  });

  const handleLogout = () => {
    const confirmLogout = window.confirm("Apakah Anda yakin ingin logout?");
    if (confirmLogout) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      router.replace('/login');
    }
  };

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') router.replace('/login');
    else { fetchEvents(); setLoading(false); }
  }, [router]);

  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/events');
      setEvents(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    const data = new FormData();
    for (let key in formData) {
      data.append(key, formData[key]);
    }

    try {
      await axios.post('http://localhost:5000/api/events', data, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data' 
        }
      });
      alert('Konser berhasil ditambahkan!');
      setFormData({ title: '', artist: '', description: '', date: '', time: '', venue: '', price: '', price_vip: '', total_tickets: '', image: null });
      fetchEvents();
    } catch (err) { alert('Gagal menambah konser.'); }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!confirm('Yakin ingin menghapus konser ini?')) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchEvents();
    } catch (err) { alert('Gagal menghapus konser.'); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin" size={40}/></div>;

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className="w-64 bg-[#0B2B22] text-white p-6 hidden md:block">
        <h1 className="text-xl font-black mb-10 flex items-center gap-2"><LayoutDashboard /> KONSER.TIX</h1>
        <nav className="space-y-4">
          <p className="text-emerald-500 font-bold text-xs uppercase tracking-widest">Menu Utama</p>
          <a href="#" className="block hover:text-emerald-400">Dashboard</a>
          <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 font-medium mt-10 transition-colors">
            <LogOut size={18}/> Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div><p className="text-gray-400 text-sm">Total Konser</p><h3 className="text-2xl font-black">{events.length}</h3></div>
            <CalendarDays className="text-blue-500"/>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div><p className="text-gray-400 text-sm">Total Tiket</p><h3 className="text-2xl font-black">{events.reduce((acc, curr) => acc + Number(curr.total_tickets || 0), 0)}</h3></div>
            <Ticket className="text-emerald-500"/>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm h-fit">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><PlusCircle/> Input Event Baru</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="w-full p-2 border rounded-lg text-sm" placeholder="Judul Konser" onChange={(e) => setFormData({...formData, title: e.target.value})} required />
              <input className="w-full p-2 border rounded-lg text-sm" placeholder="Artis" onChange={(e) => setFormData({...formData, artist: e.target.value})} required />
              <textarea className="w-full p-2 border rounded-lg text-sm h-20" placeholder="Deskripsi Event" onChange={(e) => setFormData({...formData, description: e.target.value})} />
              <input className="w-full p-2 border rounded-lg text-sm" placeholder="Venue / Tempat" onChange={(e) => setFormData({...formData, venue: e.target.value})} required />
              <div className="grid grid-cols-2 gap-2">
                <input type="date" className="p-2 border rounded-lg text-sm" onChange={(e) => setFormData({...formData, date: e.target.value})} required />
                <input type="time" className="p-2 border rounded-lg text-sm" onChange={(e) => setFormData({...formData, time: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="number" className="p-2 border rounded-lg text-sm" placeholder="Harga Reg" onChange={(e) => setFormData({...formData, price: e.target.value})} />
                <input type="number" className="p-2 border rounded-lg text-sm" placeholder="Harga VIP" onChange={(e) => setFormData({...formData, price_vip: e.target.value})} />
              </div>
              <input type="number" className="w-full p-2 border rounded-lg text-sm" placeholder="Total Tiket" onChange={(e) => setFormData({...formData, total_tickets: e.target.value})} />
              <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
                <UploadCloud className="text-slate-400" />
                <span className="text-xs text-slate-400">{formData.image ? formData.image.name : "Upload Poster Konser"}</span>
                <input type="file" className="hidden" onChange={(e) => setFormData({...formData, image: e.target.files[0]})} />
              </label>
              <button className="w-full bg-[#0B2B22] text-white py-3 rounded-xl font-bold hover:bg-black transition-all">Publish Konser</button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-4 text-left">Konser</th>
                  <th className="p-4 text-left">Harga Reg/VIP</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {events.map((ev) => (
                  <tr key={ev.id} className="border-b hover:bg-slate-50 cursor-pointer" onClick={() => router.push(`/admin/event/${ev.id}`)}>
                    <td className="p-4 font-semibold">{ev.title}</td>
                    <td className="p-4 text-gray-600">Rp {Number(ev.price).toLocaleString()} / Rp {Number(ev.price_vip).toLocaleString()}</td>
                    <td className="p-4 text-center">
                      <button onClick={(e) => handleDelete(e, ev.id)} className="text-red-500 hover:text-red-700"><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}