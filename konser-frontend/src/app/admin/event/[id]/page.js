'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { ArrowLeft, Calendar, MapPin, Users, Tag } from 'lucide-react';

export default function EventDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/events/${id}`)
      .then(res => setEvent(res.data))
      .catch(err => console.error("Error fetching event:", err));
  }, [id]);

  if (!event) return <div className="p-10 text-center">Memuat detail konser...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Tombol Back */}
      <button 
        onClick={() => router.back()} 
        className="mb-6 flex items-center gap-2 text-slate-600 hover:text-black transition-colors font-semibold"
      >
        <ArrowLeft size={20} /> Kembali ke Dashboard
      </button>

      {/* Judul & Nama Artis */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-[#0B2B22]">{event.title}</h1>
        <p className="text-xl font-medium text-slate-500 mt-2 flex items-center gap-2">
          Dibawakan oleh: <span className="text-emerald-700 font-bold">{event.artist}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri: Informasi */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            {event.image ? (
              <img src={event.image} alt={event.title} className="w-full h-80 object-cover rounded-xl mb-6" />
            ) : (
              <div className="w-full h-80 bg-slate-200 rounded-xl mb-6 flex items-center justify-center text-slate-500">Tidak ada gambar</div>
            )}
            
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Tentang Event</h2>
              <p className="text-slate-600 leading-relaxed">{event.description || "Tidak ada deskripsi tersedia."}</p>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-3">
                  <Calendar className="text-emerald-700"/> 
                  <span>{new Date(event.date).toLocaleDateString('id-ID', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'})}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-emerald-700"/> 
                  <span>{event.venue || "Lokasi belum ditentukan"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Manajemen Tiket */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-8">
            <h2 className="font-bold text-lg mb-6 flex items-center gap-2"><Tag size={20}/> Manajemen Tiket</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between p-4 bg-slate-50 rounded-xl">
                <span>Harga Regular</span>
                <span className="font-bold">Rp {Number(event.price || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between p-4 bg-slate-50 rounded-xl">
                <span>Harga VIP</span>
                <span className="font-bold">Rp {Number(event.price_vip || 0).toLocaleString()}</span>
              </div>
              
              <div className="p-5 bg-[#0B2B22] text-white rounded-xl mt-6">
                <p className="text-emerald-400 text-sm">Total Tiket Tersedia</p>
                <p className="text-4xl font-black">{event.total_tickets || 0}</p>
                <div className="mt-4 pt-4 border-t border-emerald-900 flex items-center gap-2 text-sm">
                  <Users size={16}/> Tiket terjual belum terdata
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}