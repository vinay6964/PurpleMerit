"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const api_base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api/v1';

export default function Login_page() {
  const router = useRouter();
  const [email, set_email] = useState('');
  const [password, set_password] = useState('');
  const [error, set_error] = useState('');

  const handle_submit = async (e: React.FormEvent) => {
    e.preventDefault();
    set_error('');
    const response = await fetch(`${api_base}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) {
      set_error('Login failed');
      return;
    }
    const data = await response.json();
    localStorage.setItem('access_token', data.tokens.access_token);
    localStorage.setItem('refresh_token', data.tokens.refresh_token);
    router.push('/dashboard');
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '0 auto' }}>
      <h2>Login</h2>
      <form className="grid" onSubmit={handle_submit} style={{ gap: 12 }}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => set_email(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => set_password(e.target.value)}
        />
        {error && <p style={{ color: '#f87171' }}>{error}</p>}
        <button type="submit">Sign in</button>
      </form>
    </div>
  );
}

