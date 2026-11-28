import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif', padding: '4rem', textAlign: 'center' }}>
        <h1>Page not found</h1>
        <p>
          <Link href="/">Return home</Link>
        </p>
      </body>
    </html>
  );
}
