'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Music, Calendar, MapPin, X, LogOut, Search, Loader2, ListOrdered } from 'lucide-react';
import axios from 'axios';

export default function DashboardPage() {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedConcert, setSelectedConcert] = useState(null);
  const [ticketType, setTicketType] = useState('Regular');
  const [quantity, setQuantity] = useState(1); // State baru untuk jumlah tiket

  useEffect(() => { fetchConcerts(); }, []);

  const fetchConcerts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/events');
      setConcerts(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleBooking = async () => {
    const token = localStorage.getItem('token');
    try {
      // Menggunakan state quantity yang dipilih user
      await axios.post('http://localhost:5000/api/bookings', 
        { event_id: selectedConcert.id, quantity: quantity, type: ticketType },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Pemesanan berhasil!');
      setIsModalOpen(false);
      setQuantity(1); // Reset jumlah ke 1
    } catch (err) { 
      alert('Gagal memesan. Pastikan Anda sudah login.'); 
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 px-8 h-16 flex items-center justify-between">
        <h1 className="text-xl font-black text-[#0B2B22]">KONSER.TIX</h1>
        <div className="flex gap-4 items-center">
            <Link href="/my-tickets" className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#0B2B22]">
                <ListOrdered size={16} /> Tiket Saya
            </Link>
            <button onClick={() => { localStorage.removeItem('token'); window.location.replace('/login'); }} 
                    className="text-red-500 font-bold text-sm flex items-center gap-2">
            <LogOut size={16} /> Logout
            </button>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-gradient-to-b from-[#0B2B22] to-[#1a4a3c] pt-32 pb-20 px-6 text-center text-white">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8 tracking-tighter">Temukan Konser Impianmu</h1>
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            className="w-full py-3.5 pl-12 pr-6 rounded-xl text-slate-900 bg-white border border-slate-200 outline-none focus:ring-4 ring-emerald-500/20 shadow-sm" 
            placeholder="Cari artis atau nama konser..." 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>
      </header>

      {/* Grid Konser */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-[#0B2B22]" size={40}/></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {concerts.filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase())).map((c) => (
              <div key={c.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex gap-4">
                <div className="w-24 h-24 bg-slate-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                  {c.image ? <img src={c.image} className="w-full h-full object-cover rounded-xl" /> : <Music className="text-slate-400"/>}
                </div>
                <div className="flex flex-col justify-between py-0.5 flex-grow">
                  <div>
                    <h3 className="font-black text-md leading-tight">{c.title}</h3>
                    <p className="text-emerald-700 text-xs font-bold">{c.artist}</p>
                  </div>
                  <div className="text-xs text-slate-500 space-y-0.5">
                    <div className="flex items-center gap-1.5"><Calendar size={13}/> {c.date}</div>
                    <div className="flex items-center gap-1.5"><MapPin size={13}/> {c.venue}</div>
                  </div>
                  <button onClick={() => { setSelectedConcert(c); setIsModalOpen(true); }} 
                          className="w-full bg-slate-900 text-white py-2 rounded-lg text-xs font-bold hover:bg-[#0B2B22]">
                    Pesan Tiket
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-black">Pilih Kategori</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400"><X size={20}/></button>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              {['Regular', 'VIP'].map((type) => (
                <button key={type} onClick={() => setTicketType(type)} 
                        className={`py-3 rounded-xl border-2 font-bold transition-all ${ticketType === type ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-slate-100'}`}>
                  {type}<div className="text-[10px] font-normal opacity-70">Rp {type === 'Regular' ? Number(selectedConcert?.price || 0).toLocaleString() : Number(selectedConcert?.price_vip || 0).toLocaleString()}</div>
                </button>
              ))}
            </div>

            {/* Kontrol Jumlah Tiket */}
            <div className="flex items-center justify-between mb-6 bg-slate-50 p-3 rounded-xl">
              <span className="font-bold text-sm">Jumlah Tiket</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-lg bg-white border border-slate-200 font-bold">-</button>
                <span className="font-black w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-200 font-bold">+</button>
              </div>
            </div>

            <button onClick={handleBooking} className="w-full py-3 bg-[#0B2B22] text-white rounded-xl font-bold hover:bg-black transition-colors">Konfirmasi Pesanan</button>
          </div>
        </div>
      )}
    </div>
  );
}