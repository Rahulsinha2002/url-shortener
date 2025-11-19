'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';

export default function Home() {
  const { data: session } = useSession();
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<{ shortUrl: string; qr: string } | null>(null);
  const [error, setError] = useState('');

  const shorten = async () => {
    setError('');
    const res = await fetch('/api/shorten', {
      method: 'POST',
      body: JSON.stringify({ url }),
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (res.ok) {
      setResult(data);
    } else {
      setError(data.error);
    }
  };

  if (!session) return <div className="text-center mt-10">Please log in to shorten URLs.</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Shorten Your URL</h1>
        <input
          className="w-full p-2 border rounded mb-4"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL (e.g., https://example.com)"
        />
        <button
          onClick={shorten}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Shorten
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
        {result && (
          <div className="mt-4 text-center">
            <p className="mb-2">
              Short URL: <a href={result.shortUrl} className="text-blue-500 underline" target="_blank">{result.shortUrl}</a>
            </p>
            <p className="mb-2">QR Code:</p>
            <img src={result.qr} alt="QR Code" className="mx-auto border rounded" />
          </div>
        )}
      </div>
    </div>
  );
}