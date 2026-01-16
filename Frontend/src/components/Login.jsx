import React, { useState } from 'react'

export default function Login({ onAuth }){
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e){
    e.preventDefault();
    setError(null);
    setLoading(true);
    try{
      const res = await fetch('http://localhost:4000/api/auth/login', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(form) });
      const data = await res.json();
      if(res.ok && data.token) onAuth(data.token, data.user);
      else setError(data.message || JSON.stringify(data));
    }catch(err){ setError(err.message) } finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="max-w-sm p-4 border rounded bg-white ml-4">
      <h3 className="text-lg font-bold mb-3">Login</h3>
      {error && <div className="mb-3 text-sm text-red-700">{error}</div>}
      <div className="mb-2">
        <label className="block text-sm mb-1">Email</label>
        <input className="w-full px-3 py-2 border rounded" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      </div>
      <div className="mb-4">
        <label className="block text-sm mb-1">Password</label>
        <input type="password" className="w-full px-3 py-2 border rounded" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-green-600 text-white rounded" disabled={loading}>{loading? 'Signing...' : 'Login'}</button>
      </div>
    </form>
  )
}
