'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

export default function Dashboard() {
  const { data: session } = useSession();
  const [links, setLinks] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/links')
      .then((res) => res.json())
      .then(setLinks);
  }, []);

  const viewStats = async (id: string) => {
    const res = await fetch(`/api/stats/${id}`);
    const data = await res.json();
    setStats(data);
  };

  const deleteLink = async (id: string) => {
    await fetch(`/api/links/${id}`, { method: 'DELETE' });
    setLinks(links.filter((link) => link.id !== id));
  };

  if (!session) return <div className="text-center mt-10">Please log in.</div>;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <h1 className="text-3xl font-bold mb-6">Your Links</h1>
      {links.map((link) => (
        <div key={link.id} className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
          <p><strong>Original:</strong> {link.originalUrl}</p>
          <p><strong>Short Code:</strong> {link.shortCode} | <strong>Clicks:</strong> {link.clicks}</p>
          <button
            onClick={() => viewStats(link.id)}
            className="bg-green-500 text-white p-2 rounded mr-2 hover:bg-green-600"
          >
            View Stats
          </button>
          <button
            onClick={() => deleteLink(link.id)}
            className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      ))}
      {stats && (
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mt-6">
          <h2 className="text-xl font-bold mb-2">Stats for {stats.link.shortCode}</h2>
          <p>Total Clicks: {stats.clicks}</p>
          <ul>
            {stats.details.map((click: any) => (
              <li key={click.id}>Clicked at {click.clickedAt} from {click.referrer || 'Direct'}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}