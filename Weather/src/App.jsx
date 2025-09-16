import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="container">
        <div className="left-container">
          <div className="Search-bar">
            <input
              type="text"
              placeholder="Search city"
              onChange={(e) => setCity(e.target.value)}
            ></input>
          </div>
          <h3>Favorites</h3>
          <ul className="favorites"></ul>
          <h3>☀️Delhi</h3>
          <h3>🌙Mumbai</h3>
          <h3>🌤️Chennai</h3>
          <div className="sidebar-menu">
            <p>⚙️ Settings</p>
            <p>🌙 Theme</p>
            <p>👤 Profile</p>
          </div>
        </div>

        <div className="right-container">
          <div className="weather-info">
            <h2>
              <b>Delhi</b>
            </h2>
            <p>Tuesday, 20Aug 2025</p>
          </div>

          <div className="current-weather">
            <div className="temp">
              <h1>18°C</h1>
              <p>Mostly Sunny</p>
              <div className="icon">☀️</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
