import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'PurpleMint Workspace',
  description: 'Real-time collaborative workspace console'
};

export default function Root_layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main style={{ padding: '28px', maxWidth: 1200, margin: '0 auto' }}>
          {children}
        </main>
      </body>
    </html>
  );
}

