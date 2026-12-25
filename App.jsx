import { useState } from 'react'
import './App.css'

const dashboards = [
  {
    id: 'ai-server',
    title: 'AI Server Dashboard - CSP Accounts',
    url: 'https://app.powerbi.com/reportEmbed?reportId=1319f78a-6209-4c41-aea5-e62338e92ec5&appId=b675131b-d1d4-4f02-99e7-d02593f44f0f&autoAuth=true&ctid=945c199a-83a2-4e80-9f8c-5a91be5752dd&actionBarEnabled=true'
  },
  {
    id: 'spacexsi',
    title: 'SpaceXSI Dashboard',
    url: 'https://app.powerbi.com/reportEmbed?reportId=c9d88450-c8de-43c1-8078-c62dd20c3e56&appId=b675131b-d1d4-4f02-99e7-d02593f44f0f&autoAuth=true&ctid=945c199a-83a2-4e80-9f8c-5a91be5752dd'
  },
  {
    id: 'whales',
    title: 'Whales Case Volume by Site',
    url: 'https://app.powerbi.com/reportEmbed?reportId=8b0f4e9e-c182-4bff-873e-13702cca86d2&appId=b675131b-d1d4-4f02-99e7-d02593f44f0f&autoAuth=true&ctid=945c199a-83a2-4e80-9f8c-5a91be5752dd'
  }
]

function App() {
  const [activeDashboard, setActiveDashboard] = useState(dashboards[0])

  return (
    <div className="app">
      <header className="header">
        <h1>PowerBI Dashboard Portal</h1>
        <p className="subtitle">Data refreshes every 60 minutes</p>
      </header>

      <nav className="nav">
        {dashboards.map((dashboard) => (
          <button
            key={dashboard.id}
            className={`nav-button ${activeDashboard.id === dashboard.id ? 'active' : ''}`}
            onClick={() => setActiveDashboard(dashboard)}
          >
            {dashboard.title}
          </button>
        ))}
      </nav>

      <main className="main">
        <div className="dashboard-container">
          <iframe
            title={activeDashboard.title}
            className="powerbi-iframe"
            src={activeDashboard.url}
            frameBorder="0"
            allowFullScreen={true}
          />
        </div>
      </main>

      <footer className="footer">
        <p>Last refresh: {new Date().toLocaleString()}</p>
      </footer>
    </div>
  )
}

export default App
