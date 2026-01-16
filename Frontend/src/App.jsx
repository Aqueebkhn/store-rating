import React, { useState } from 'react'
import Signup from './components/Signup'
import Login from './components/Login'
import Stores from './components/Stores'
import Admin from './components/Admin'

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [showAdmin, setShowAdmin] = useState(false);
  if(!token) return <div className="p-6"><h2 className="text-xl font-bold">Sign up</h2><Signup onAuth={(t,u)=>{setToken(t); setUser(u); localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(u));}} /><h2 className="mt-4 text-xl font-bold">Or login</h2><Login onAuth={(t,u)=>{setToken(t); setUser(u); localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(u));}} /></div>
  return <div className="p-6">
    <div className="flex items-center gap-4 mb-4">
      <div className="flex-1">
        <strong>Welcome,</strong> {user?.name}
      </div>
      {user?.role === 'admin' && <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={()=>setShowAdmin(s=>!s)}>{showAdmin? 'Close Admin':'Open Admin'}</button>}
      <button className="px-3 py-1 border rounded" onClick={()=>{localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(null); setUser(null);}}>Logout</button>
    </div>
    {showAdmin ? <Admin token={token} onClose={()=>setShowAdmin(false)} /> : <>
      <h2 className="text-2xl font-bold mb-2">Stores</h2>
      <Stores token={token} user={user} />
    </>}
  </div>
}
