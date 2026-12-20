import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4001';
const IS_STAGING = API_URL.endsWith(':4001');

export default function App() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/profile/1`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setProfile)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <main>
      <p className={`env ${IS_STAGING ? 'staging' : 'local'}`}>
        API: {API_URL} ({IS_STAGING ? 'staging' : 'local'})
      </p>
      {error && <p className="error">Could not load profile: {error}</p>}
      {profile && (
        <section className="card">
          <div className="avatar">{profile.initials}</div>
          <h1>{profile.name}</h1>
          {/* Demo issue A: show profile.plan here as a badge */}
          <button className="primary">Book a visit</button>
        </section>
      )}
    </main>
  );
}
