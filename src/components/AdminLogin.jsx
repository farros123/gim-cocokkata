import React, { useState } from "react";

export default function AdminLogin({ adminCredentials, onSuccess, onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function login() {
    if (username.trim() === adminCredentials.username && password.trim() === adminCredentials.password) {
      onSuccess();
      setUsername(""); setPassword("");
    } else {
      alert("Username atau password salah!");
      setPassword("");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">🔐 Login Admin</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Masukkan username" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full px-3 py-2 border rounded-lg" placeholder="Masukkan password" onKeyDown={(e)=>{ if(e.key==='Enter') login();}} />
        </div>
        <div className="flex gap-3">
          <button onClick={login} className="flex-1 bg-indigo-600 text-white px-6 py-2 rounded-lg">Masuk</button>
          <button onClick={onBack} className="flex-1 bg-gray-500 text-white px-6 py-2 rounded-lg">Kembali</button>
        </div>
      </div>
      
    </div>
  );
}
