import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userId: number;
}

function UserProfile({ userId }: UserProfileProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadedUserId, setLoadedUserId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    console.log(`Fetching user data for userId: ${userId}`);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Gagal mengambil data pengguna');
        }
        return response.json();
      })
      .then((data: User) => {
        if (!data || !data.name) {
          setUser(null);
        } else {
          setUser(data);
        }
        setLoadedUserId(userId);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        console.error('Error fetching user:', error);
        setUser(null);
        setLoadedUserId(userId);
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [userId]);

  const isStale = loadedUserId !== userId;

  if (loading || isStale) return <p>Memuat data pengguna...</p>;
  if (!user) return <p>Pengguna tidak ditemukan.</p>;

  return (
    <div>
      <h2>Profil Pengguna</h2>
      <p>Nama: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default UserProfile;