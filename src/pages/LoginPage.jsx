// import React from 'react'
// import { useNavigate } from 'react-router-dom'


// export default function LoginPage() {
// const navigate = useNavigate()
// return (
// <div className="min-h-screen flex items-center justify-center" style={{ background: '#F8F4EC' }}>
// <div className="p-8 rounded-2xl shadow-md w-full max-w-md text-center" style={{ background: 'white' }}>
// <h1 className="text-2xl font-semibold mb-4" style={{ color: '#FF8FB7' }}>PharmaTrade — Admin (Demo)</h1>
// <p className="mb-6 text-sm text-gray-600">Login placeholder.</p>
// <button
// onClick={() => navigate('/admin/dashboard')}
// className="px-6 py-3 rounded-full font-medium shadow"
// style={{ background: '#FF8FB7', color: 'white' }}
// >
// Login
// </button>
// </div>
// </div>
// )
// }

import React from "react";

export default function LoginPage({ onLogin }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#F8F4EC" }}
    >
      <button
        onClick={onLogin}
        className="px-6 py-3 rounded text-white font-semibold"
        style={{ background: "#FF8FB7" }}
      >
        Login
      </button>
    </div>
  );
}
