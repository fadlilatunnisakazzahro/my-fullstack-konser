'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft } from 'lucide-react'; // 1. Import ikon ArrowLeft

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyTickets();
  }, []);

  const fetchMyTickets = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.replace('/login');
        return;
      }
      const res = await axios.get('http://localhost:5000/api/bookings/my-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
    } catch (err) {
      if (err.response && (err.response.status === 403 || err.response.status === 401)) {
        alert("Sesi Anda telah berakhir. Silakan login kembali.");
        localStorage.removeItem('token');
        window.location.replace('/login');
      } else {
        console.error("Gagal mengambil tiket:", err);
        alert("Gagal memuat data tiket.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-screen bg-slate-50">
      {/* 2. Tombol Back */}
      <button 
        onClick={() => window.history.back()} 
        className="flex items-center gap-2 text-slate-500 hover:text-[#0B2B22] mb-6 font-bold transition-colors"
      >
        <ArrowLeft size={20} /> Kembali
      </button>

      <h1 className="text-2xl font-black mb-8 text-[#0B2B22]">Tiket Saya</h1>
      
      {loading ? (
        <p className="text-slate-500">Memuat tiket...</p>
      ) : tickets.length === 0 ? (
        <div className="text-center py-20">
            <p className="text-slate-500 mb-4">Anda belum memiliki riwayat pemesanan tiket.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((t) => (
            <div key={t.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="font-black text-lg text-slate-900">{t.title}</h3>
                <div className="mt-3 text-xs text-slate-500 space-y-1">
                  <p>Tipe: <span className="font-bold text-slate-800">{t.ticket_type}</span></p>
                  <p>Jumlah: <span className="font-bold text-slate-800">{t.quantity}</span></p>
                  <p>Venue: <span className="text-slate-700">{t.venue}</span></p>
                  <p>Tanggal: <span className="text-slate-700">{t.date}</span></p>
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <QRCodeSVG 
                  value={`Booking-ID:${t.id}`} 
                  size={80} 
                  level={"M"} 
                  className="mb-2"
                />
                <span className="text-[10px] text-slate-400 font-mono">ID: {t.id}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}