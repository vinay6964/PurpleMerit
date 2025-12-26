import Link from 'next/link';

export default function Home_page() {
  return (
    <div className="grid" style={{ gap: 24 }}>
      <div className="card">
        <h1>Realtime Collaboration</h1>
        <p>
          Backend-powered collaborative workspace with role-based access,
          realtime events, and async job execution.
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/login">Login</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

