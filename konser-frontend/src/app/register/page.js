'use client';

import { useState } from 'react';
import { Ticket, Mail, Lock, User, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminCode, setAdminCode] = useState(''); // State untuk kode admin
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Kirim adminCode ke backend (akan divalidasi di controller)
      await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password,
        role: adminCode ? 'admin' : 'user', // Jika ada kode, kirim role admin
        adminCode, 
      });

      alert('Registrasi Berhasil! Silakan login.');
      router.push('/login');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Registrasi gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex w-full flex-col justify-center px-8 py-12 sm:px-16 lg:w-[45%] xl:px-24 bg-white shadow-xl z-10">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-md shadow-emerald-700/20">
                <Ticket size={20} className="rotate-[-15deg]" />
              </div>
              <span className="text-xl font-black tracking-wider text-emerald-700">KONSER.TIX</span>
            </div>
            <button onClick={() => router.push('/login')} className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-emerald-700 transition-colors cursor-pointer">
              <ArrowLeft size={14} /> <span>Login</span>
            </button>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">Buat Akun Baru</h2>
          <p className="mt-2.5 text-sm font-medium text-gray-500">Daftarkan diri Anda untuk mulai memesan tiket konser.</p>

          <form onSubmit={handleRegister} className="mt-8 space-y-5">
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama lengkap" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-4 text-sm focus:ring-2 focus:ring-emerald-600 outline-none" />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-4 text-sm focus:ring-2 focus:ring-emerald-600 outline-none" />
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-4 text-sm focus:ring-2 focus:ring-emerald-600 outline-none" />
            
            {/* Input Kode Admin */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-emerald-600"><ShieldCheck size={18} /></div>
              <input type="text" value={adminCode} onChange={(e) => setAdminCode(e.target.value)} placeholder="Kode Admin (Opsional)" className="w-full rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 py-3.5 pl-11 pr-4 text-sm text-emerald-900 font-bold placeholder:text-emerald-400 focus:border-emerald-600 outline-none transition-all" />
            </div>

            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3.5 text-sm font-bold text-white hover:bg-emerald-600 transition-all">
              {loading ? <Loader2 size={18} className="animate-spin" /> : <span>Daftar Akun</span>}
            </button>
          </form>
        </div>
      </div>

      <div className="relative hidden w-0 flex-1 lg:block">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/90 to-emerald-900/40 z-10" />
        <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1574&auto=format&fit=crop" alt="Concert" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}