import React, { useEffect, useState } from 'react'

export default function AdminStores({ token }){
  const [stores, setStores] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  async function load(){
    const res = await fetch('http://localhost:4000/api/admin/stores', { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setStores(data);
  }

  useEffect(()=>{ load() }, []);

  async function create(e){
    e.preventDefault();
    await fetch('http://localhost:4000/api/admin/stores', { method:'POST', headers:{'content-type':'application/json', Authorization:`Bearer ${token}`}, body: JSON.stringify({ name, email, address }) });
    setName(''); setEmail(''); setAddress('');
    load();
  }

  return <div>
    <form onSubmit={create} className="mb-4 grid grid-cols-3 gap-2">
      <input className="px-2 py-1 border rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="px-2 py-1 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="px-2 py-1 border rounded" placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} />
      <div></div>
      <button className="px-3 py-1 bg-green-600 text-white rounded" type="submit">Add Store</button>
    </form>

    <table className="min-w-full table-auto border-collapse">
      <thead>
        <tr className="text-left border-b"><th className="px-2 py-2">Name</th><th className="px-2 py-2">Email</th><th className="px-2 py-2">Address</th><th className="px-2 py-2">Rating</th></tr>
      </thead>
      <tbody>
        {stores.map(s=> (
          <tr key={s.id} className="border-b"><td className="px-2 py-2">{s.name}</td><td className="px-2 py-2">{s.email}</td><td className="px-2 py-2">{s.address}</td><td className="px-2 py-2">{(s.rating||0).toFixed? (s.rating||0).toFixed(2) : (s.rating||0)}</td></tr>
        ))}
      </tbody>
    </table>
  </div>
}
