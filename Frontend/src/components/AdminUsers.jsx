import React, { useEffect, useState } from 'react'

export default function AdminUsers({ token }){
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  async function load(){
    const res = await fetch(`http://localhost:4000/api/admin/users?q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setUsers(data);
  }

  useEffect(()=>{ load() }, []);

  function sorted(list){
    return [...list].sort((a,b)=>{
      const va = (a[sortField]||'').toString().toLowerCase();
      const vb = (b[sortField]||'').toString().toLowerCase();
      if(va<vb) return sortDir==='asc' ? -1 : 1;
      if(va>vb) return sortDir==='asc' ? 1 : -1;
      return 0;
    })
  }

  return <div>
    <div className="mb-4 flex gap-2">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Filter by name/email/address/role" className="px-2 py-1 border rounded" />
      <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={load}>Filter</button>
      <div className="ml-auto">Sort:
        <select value={sortField} onChange={e=>setSortField(e.target.value)} className="ml-2 border rounded px-2">
          <option value="name">Name</option>
          <option value="email">Email</option>
          <option value="address">Address</option>
          <option value="role">Role</option>
        </select>
        <button className="ml-2 px-2 py-1 border rounded" onClick={()=>setSortDir(d=> d==='asc'? 'desc':'asc')}>{sortDir}</button>
      </div>
    </div>

    <table className="min-w-full table-auto border-collapse">
      <thead>
        <tr className="text-left border-b"><th className="px-2 py-2">Name</th><th className="px-2 py-2">Email</th><th className="px-2 py-2">Address</th><th className="px-2 py-2">Role</th></tr>
      </thead>
      <tbody>
        {sorted(users).map(u=> (
          <tr key={u.id} className="border-b"><td className="px-2 py-2">{u.name}</td><td className="px-2 py-2">{u.email}</td><td className="px-2 py-2">{u.address}</td><td className="px-2 py-2">{u.role}</td></tr>
        ))}
      </tbody>
    </table>
  </div>
}
