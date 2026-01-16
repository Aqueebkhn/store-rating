import React, { useState } from 'react'

const passwordPattern = /(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}/;

export default function Signup({ onAuth }){
  const [form, setForm] = useState({ name:'', email:'', address:'', password:'' });
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  function validate(){
    const errs = [];
    if(!form.name || form.name.length < 20 || form.name.length > 60) errs.push('Name must be 20-60 characters');
    if(!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.push('Email is invalid');
    if(form.address && form.address.length > 400) errs.push('Address too long');
    if(!form.password || !passwordPattern.test(form.password)) errs.push('Password 8-16 chars, include uppercase and special char');
    setErrors(errs);
    return errs.length === 0;
  }

  async function submit(e){
    e.preventDefault();
    if(!validate()) return;
    setLoading(true);
    try{
      const res = await fetch('http://localhost:4000/api/auth/signup', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(form) });
      const data = await res.json();
      if(res.ok && data.token) onAuth(data.token, data.user);
      else setErrors([data.message || JSON.stringify(data)]);
    }catch(err){
      setErrors([err.message]);
    }finally{ setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="max-w-md p-4 border rounded bg-white">
      <h3 className="text-lg font-bold mb-3">Create account</h3>
      {errors.length>0 && <div className="mb-3 text-sm text-red-700">
        {errors.map((e,i)=><div key={i}>• {e}</div>)}
      </div>}
      <div className="mb-2">
        <label className="block text-sm mb-1">Name</label>
        <input className="w-full px-3 py-2 border rounded" placeholder="Full name (20-60 chars)" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      </div>
      <div className="mb-2">
        <label className="block text-sm mb-1">Email</label>
        <input className="w-full px-3 py-2 border rounded" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      </div>
      <div className="mb-2">
        <label className="block text-sm mb-1">Address</label>
        <textarea className="w-full px-3 py-2 border rounded" placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
      </div>
      <div className="mb-4">
        <label className="block text-sm mb-1">Password</label>
        <input type="password" className="w-full px-3 py-2 border rounded" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>{loading? 'Signing...' : 'Sign up'}</button>
      </div>
    </form>
  )
}
