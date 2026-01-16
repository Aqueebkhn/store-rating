import React, { useState } from 'react'
import AdminUsers from './AdminUsers'
import AdminStores from './AdminStores'

export default function Admin({ token, onClose }){
  const [view, setView] = useState('dashboard');
  return <div className="p-4 border rounded bg-gray-50">
    <div className="flex items-center gap-2 mb-4">
      <button className={`px-3 py-1 rounded ${view==='dashboard'? 'bg-indigo-600 text-white' : 'border'}`} onClick={()=>setView('dashboard')}>Dashboard</button>
      <button className={`px-3 py-1 rounded ${view==='users'? 'bg-indigo-600 text-white' : 'border'}`} onClick={()=>setView('users')}>Users</button>
      <button className={`px-3 py-1 rounded ${view==='stores'? 'bg-indigo-600 text-white' : 'border'}`} onClick={()=>setView('stores')}>Stores</button>
      <div className="ml-auto"><button className="px-3 py-1 border rounded" onClick={onClose}>Close</button></div>
    </div>
    <div>
      {view==='dashboard' && <Dashboard token={token} />}
      {view==='users' && <AdminUsers token={token} />}
      {view==='stores' && <AdminStores token={token} />}
    </div>
  </div>
}

function Dashboard({ token }){
  const [stats, setStats] = useState(null);
  React.useEffect(()=>{
    fetch('http://localhost:4000/api/admin/dashboard', { headers: { Authorization: `Bearer ${token}` } }).then(r=>r.json()).then(setStats).catch(()=>{});
  },[])
  if(!stats) return <div>Loading...</div>
  return <div className="grid grid-cols-3 gap-4">
    <div className="p-4 border rounded bg-white">
      <div className="text-sm text-gray-500">Total Users</div>
      <div className="text-2xl font-bold">{stats.totalUsers}</div>
    </div>
    <div className="p-4 border rounded bg-white">
      <div className="text-sm text-gray-500">Total Stores</div>
      <div className="text-2xl font-bold">{stats.totalStores}</div>
    </div>
    <div className="p-4 border rounded bg-white">
      <div className="text-sm text-gray-500">Total Ratings</div>
      <div className="text-2xl font-bold">{stats.totalRatings}</div>
    </div>
  </div>
}
