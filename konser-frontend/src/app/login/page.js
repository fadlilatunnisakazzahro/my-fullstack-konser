'use client';

import { useState } from 'react';
import { Ticket, Mail, Lock, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Pastikan backend Anda mengirimkan { token, role }
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      // Simpan token dan role
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role); 

      alert('Login Berhasil!');

      // Redirect berdasarkan role
      if (response.data.role === 'admin') {
        window.location.replace('/admin');
      } else {
        window.location.replace('/');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Login gagal, periksa email & password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex w-full flex-col justify-center px-8 py-12 sm:px-16 lg:w-[45%] xl:px-24 bg-white shadow-xl z-10">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center gap-2 mb-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-md shadow-emerald-700/20">
              <Ticket size={20} className="rotate-[-15deg]" />
            </div>
            <span className="text-xl font-black tracking-wider text-emerald-700">KONSER.TIX</span>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">Selamat Datang Kembali!</h2>
          <p className="mt-2.5 text-sm font-medium text-gray-500">Masuk ke akunmu untuk mengamankan tiket konser impian malam ini.</p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">Email Address</label>
              <div className="mt-1.5 relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400"><Mail size={18} /></div>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">Password</label>
              <div className="mt-1.5 relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400"><Lock size={18} /></div>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all" />
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 hover:bg-emerald-600 active:scale-[0.99] transition-all disabled:bg-gray-300 cursor-pointer">
                {loading ? <Loader2 size={18} className="animate-spin" /> : <span>Masuk Sekarang</span>}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-gray-600">
            Belum punya akun?{' '}
            <button onClick={() => router.push('/register')} className="text-emerald-700 hover:text-emerald-600 font-bold underline underline-offset-4 cursor-pointer">Daftar di sini</button>
          </p>

          <p className="mt-8 text-center text-xs text-gray-400 font-medium">&copy; 2026 KONSER.TIX. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>

      <div className="relative hidden w-0 flex-1 lg:block">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/90 to-emerald-900/40 z-10" />
        <img src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1674&auto=format&fit=crop" alt="Live Concert" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute bottom-16 left-16 right-16 z-20 text-white">
          <blockquote className="space-y-3">
            <p className="text-2xl font-medium tracking-wide leading-relaxed text-emerald-100/90 italic">"Musik memberikan jiwa pada alam semesta, sayap pada pikiran, dan terbang pada imajinasi."</p>
            <footer className="text-sm font-bold tracking-wider uppercase text-emerald-400">— Plato</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}