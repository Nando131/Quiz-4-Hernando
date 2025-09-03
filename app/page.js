'use client';

import Link from 'next/link';
import { Button } from 'antd';

export default function Home() {
  return (
    <main className="container">
      <h1>Welcome</h1>
      <p>Silakan buka Table Quiz.</p>
      <Link href="/table-quiz">
        <Button type="primary">Go to Table Quiz</Button>
      </Link>
    </main>
  );
}
