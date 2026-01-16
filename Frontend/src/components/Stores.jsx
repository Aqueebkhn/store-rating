import React, { useEffect, useState } from 'react'

export default function Stores({ token, user }){
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  async function load(){
    const res = await fetch(`http://localhost:4000/api/stores?q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setStores(data);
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

  async function submitRating(storeId, score){
    await fetch('http://localhost:4000/api/ratings', { method:'POST', headers:{'content-type':'application/json', Authorization:`Bearer ${token}`}, body: JSON.stringify({ storeId, score }) });
    load();
  }

  return <div>
    <div className="mb-4 flex gap-2">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name or address" className="px-2 py-1 border rounded" />
      <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={load}>Search</button>
      <div className="ml-auto">Sort:
        <select value={sortField} onChange={e=>setSortField(e.target.value)} className="ml-2 border rounded px-2">
          <option value="name">Name</option>
          <option value="address">Address</option>
          <option value="average">Rating</option>
        </select>
        <button className="ml-2 px-2 py-1 border rounded" onClick={()=>setSortDir(d=> d==='asc'? 'desc':'asc')}>{sortDir}</button>
      </div>
    </div>

    <table className="min-w-full table-auto border-collapse">
      <thead>
        <tr className="text-left border-b">
          <th className="px-2 py-2">Store Name</th>
          <th className="px-2 py-2">Address</th>
          <th className="px-2 py-2">Overall Rating</th>
          <th className="px-2 py-2">Your Rating</th>
          <th className="px-2 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {sorted(stores).map(s=> (
          <tr key={s.id} className="border-b">
            <td className="px-2 py-2">{s.name}</td>
            <td className="px-2 py-2">{s.address}</td>
            <td className="px-2 py-2">{(s.average||0).toFixed(2)}</td>
            <td className="px-2 py-2">{s.userRating || '-'}</td>
            <td className="px-2 py-2">
              {[1,2,3,4,5].map(n=> (
                <button key={n} onClick={()=>submitRating(s.id, n)} className="mr-1 px-2 py-1 border rounded">{n}</button>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
}
