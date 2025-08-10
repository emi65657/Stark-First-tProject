import { useState } from 'react';

export default function Dashboard() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div className="dashboard">
      <header className="header">
        <h1>StarkQuest Dashboard</h1>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </header>

      <main className="content">
        <section className="card">
          <h2>Creators</h2>
          <p>Earn tokens from your content engagement.</p>
        </section>
        <section className="card">
          <h2>Learners</h2>
          <p>Unlock rewards and NFTs as you progress.</p>
        </section>
        <section className="card">
          <h2>Milestones</h2>
          <p>Track your achievements and progress.</p>
        </section>
      </main>

      <style jsx>{`
        .dashboard {
          max-width: 960px;
          margin: 0 auto;
          padding: 1rem;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .theme-toggle {
          background: none;
          border: 1px solid var(--text-color);
          border-radius: 5px;
          padding: 0.5rem 1rem;
          cursor: pointer;
          color: var(--text-color);
          font-size: 1rem;
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .theme-toggle:hover {
          background-color: var(--text-color);
          color: var(--bg-color);
        }
        .content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        .card {
          border: 1px solid var(--text-color);
          border-radius: 8px;
          padding: 1rem;
          background-color: var(--bg-color);
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        @media (min-width: 600px) {
          .content {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 900px) {
          .content {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
