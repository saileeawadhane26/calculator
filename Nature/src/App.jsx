import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <input
          type="text"
          placeholder="Search city..."
          className="search-box"
        />

        <h3>Favorites</h3>
        <ul className="favorites">
          <li className="active">
            <span>☀️</span> San Francisco
          </li>
          <li>
            <span>🌤️</span> New York
          </li>
          <li>
            <span>🌧️</span> London
          </li>
        </ul>

        <div className="menu">
          <p>⚙️ Settings</p>
          <p>🌙 Theme</p>
          <p>👤 Profile</p>
        </div>
      </aside>

      {/* Main Weather Section */}
      <main className="weather-section">
        <div className="header">
          <h1>San Francisco</h1>
          <p>Tuesday, April 23</p>
        </div>

        <div className="current-weather">
          <div className="temp">
            <h2>18°C</h2>
            <p>Mostly Sunny</p>
          </div>
          <div className="icon">☀️</div>
        </div>

        <div className="hourly">
          <div className="hour">
            <p>2 PM</p>
            <span>☀️</span>
            <p>18°</p>
          </div>
          <div className="hour">
            <p>3 PM</p>
            <span>☀️</span>
            <p>18°</p>
          </div>
          <div className="hour">
            <p>4 PM</p>
            <span>☁️</span>
            <p>17°</p>
          </div>
          <div className="hour">
            <p>5 PM</p>
            <span>☁️</span>
            <p>16°</p>
          </div>
          <div className="hour">
            <p>6 PM</p>
            <span>🌧️</span>
            <p>15°</p>
          </div>
          <div className="hour">
            <p>7 PM</p>
            <span>🌧️</span>
            <p>15°</p>
          </div>
        </div>

        <h3>Today's Highlights</h3>
        <div className="highlights">
          <div className="card">
            <p>72%</p>
            <span>Humidity</span>
          </div>
          <div className="card">
            <p>12 km/h</p>
            <span>Wind</span>
          </div>
          <div className="card">
            <p>5</p>
            <span>UV Index</span>
          </div>
          <div className="card">
            <p>6:13 AM</p>
            <span>Sunrise</span>
          </div>
          <div className="card">
            <p>7:45 PM</p>
            <span>Sunset</span>
          </div>
          <div className="card">
            <p>16 M</p>
            <span>Visibility</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
