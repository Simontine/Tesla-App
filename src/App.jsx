import React, { useState } from "react";

const initialVehicle = {
  engine: false,
  locked: true,
  headlights: false,
  windows: false,
  wipers: false,
  climate: false,
};

const controls = [
  { key: "engine", label: "Engine", icon: "◉" },
  { key: "locked", label: "Door locks", icon: "▣" },
  { key: "headlights", label: "Headlights", icon: "☼" },
  { key: "windows", label: "Windows", icon: "▤" },
  { key: "wipers", label: "Wipers", icon: "⌁" },
  { key: "climate", label: "Climate", icon: "✳" },
];

const navItems = [
  { icon: "◫", label: "Overview" },
  { icon: "▱", label: "Vehicle" },
  { icon: "⌘", label: "Automations", badge: "2" },
  { icon: "✳", label: "AI assistant" },
  { icon: "◷", label: "Activity" },
];

function HyundaiModelViewer({ vehicle }) {
  const previewStates = [
    ["Engine", vehicle.engine ? "Running" : "Off"],
    ["Doors", vehicle.locked ? "Locked" : "Unlocked"],
    ["Lights", vehicle.headlights ? "On" : "Off"],
    ["Windows", vehicle.windows ? "Down" : "Closed"],
    ["Wipers", vehicle.wipers ? "On" : "Off"],
    ["Climate", vehicle.climate ? "On" : "Off"],
    ["Indicators", vehicle.indicator === "off" ? "Off" : vehicle.indicator === "hazard" ? "Hazards" : vehicle.indicator === "left" ? "Left" : "Right"],
  ];

  return (
    <div className="model-viewer-frame">
      <a
        className="model-launch"
        href="https://sketchfab.com/3d-models/hyundai-i20-2019-eaf554e026c146d0b5011a88bd48548a"
        target="_blank"
        rel="noreferrer"
        aria-label="Open the interactive Hyundai i20 2019 3D model on Sketchfab"
      >
        <div className="model-art">
          <img
            src="https://media.sketchfab.com/models/eaf554e026c146d0b5011a88bd48548a/thumbnails/aa8acecbf0c5480fb33fcd5195895732/dd268a1f60584414bf0e61c2b53c8931.jpeg"
            alt=""
          />
          <svg className="model-effects" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="headlight-glow">
                <stop offset="0" stopColor="#fffef0" stopOpacity=".95" />
                <stop offset=".25" stopColor="#fff7c0" stopOpacity=".65" />
                <stop offset="1" stopColor="#fff4b1" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cabin-glow">
                <stop offset="0" stopColor="#c9f5ff" stopOpacity=".45" />
                <stop offset="1" stopColor="#c9f5ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {vehicle.climate && <ellipse className="cabin-glow" cx="1235" cy="410" rx="190" ry="110" fill="url(#cabin-glow)" />}
            {vehicle.windows && (
              <path className="window-open" d="M1150 477 L1198 376 Q1219 336 1242 333 Q1277 326 1317 344 L1342 477 Z" />
            )}
            {vehicle.wipers && (
              <g className="wiper-sweep">
                <path d="M1007 449 L841 397 M1007 449 L934 362" />
              </g>
            )}
            {vehicle.headlights && (
              <g className="headlights-glow">
                <ellipse cx="872" cy="546" rx="175" ry="100" fill="url(#headlight-glow)" />
                <ellipse cx="330" cy="575" rx="95" ry="75" fill="url(#headlight-glow)" />
                <path d="M756 557 Q855 519 934 518 L975 524 Q951 562 930 573 Q846 592 796 578 Z" fill="#fffbe0" opacity=".8" />
                <path d="M312 578 Q317 562 344 553 L351 578 Z" fill="#fffbe0" opacity=".85" />
              </g>
            )}
            {vehicle.engine && <path className="engine-pulse" d="M1435 881 Q1460 865 1485 881 T1535 881" />}
          </svg>
        </div>
        <span className="model-launch-label">View interactive 3D model <span>↗</span></span>
      </a>
      <div className="model-status" aria-label="Simulated vehicle preview status">
        {previewStates.map(([label, value]) => (
          <span key={label}><b>{label}</b> {value}</span>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [vehicle, setVehicle] = useState(initialVehicle);
  const [temperature, setTemperature] = useState(22);
  const [fanSpeed, setFanSpeed] = useState(2);
  const [climateMode, setClimateMode] = useState("Auto");
  const [indicator, setIndicator] = useState("off");
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");
  const [activeNav, setActiveNav] = useState("Overview");
  const [automations, setAutomations] = useState([
    { title: "Lock doors when parked", description: "Keep your i20 secure after each trip.", enabled: true },
    { title: "Welcome lighting", description: "Turn on the headlights when you unlock.", enabled: true },
  ]);
  const [activities, setActivities] = useState([
    { title: "System connected", time: "Just now", icon: "⌁" },
    { title: "Vehicle diagnostics checked", time: "8:42 AM", icon: "✓" },
    { title: "Welcome back, Simon", time: "Yesterday", icon: "↗" },
  ]);

  function navigateTo(label) {
    setActiveNav(label);
    window.scrollTo(0, 0);
  }

  function toggleAutomation(title) {
    const automation = automations.find((item) => item.title === title);
    if (!automation) return;
    const enabled = !automation.enabled;
    setAutomations((current) =>
      current.map((item) => item.title === title ? { ...item, enabled } : item)
    );
    const activityTitle = `${title} ${enabled ? "enabled" : "disabled"}`;
    setNotice(activityTitle);
    setActivities((current) => [{ title: activityTitle, time: "Just now", icon: enabled ? "✓" : "↗" }, ...current].slice(0, 3));
  }

  function toggleControl(key) {
    setVehicle((current) => ({ ...current, [key]: !current[key] }));
    const control = controls.find((item) => item.key === key);
    const nextOn = !vehicle[key];
    const title =
      key === "locked"
        ? nextOn
          ? "Doors locked"
          : "Doors unlocked"
        : `${control.label} ${nextOn ? "turned on" : "turned off"}`;
    setNotice(title);
    setActivities((current) => [{ title, time: "Just now", icon: nextOn ? "✓" : "↗" }, ...current].slice(0, 3));
  }

  function toggleIndicator(direction) {
    const next = indicator === direction ? "off" : direction;
    setIndicator(next);
    const title = next === "off" ? "Indicators turned off" : next === "hazard" ? "Hazard lights turned on" : `${next === "left" ? "Left" : "Right"} indicator turned on`;
    setNotice(title);
    setActivities((current) => [{ title, time: "Just now", icon: "↗" }, ...current].slice(0, 3));
  }

  function sendCommand(text = prompt) {
    const command = text.trim();
    if (!command) return;
    const normalized = command.toLowerCase();
    let response = "I can help with the engine, locks, lights, windows, wipers, climate, or fuel check.";
    let change = null;

    if (/\b(start|turn on|switch on)\b.*\b(engine|hyundai|i20|car)\b/.test(normalized) || normalized === "start") {
      change = ["engine", true];
      response = "Starting sequence simulated. Engine is now running.";
    } else if (/\b(stop|turn off|shut down)\b.*\b(engine|hyundai|i20|car)\b/.test(normalized) || normalized === "stop") {
      change = ["engine", false];
      response = "Engine shutdown simulated.";
    } else if (/\b(unlock|open the locks)\b/.test(normalized)) {
      change = ["locked", false];
      response = "Doors unlocked.";
    } else if (/\b(lock)\b/.test(normalized)) {
      change = ["locked", true];
      response = "All doors locked.";
    } else if (/\b(headlights|headlamps|lights)\b/.test(normalized)) {
      change = ["headlights", !/\b(off|down)\b/.test(normalized)];
      response = `Headlights ${change[1] ? "turned on" : "turned off"}.`;
    } else if (/\b(windows?)\b/.test(normalized)) {
      change = ["windows", !/\b(up|close|closed)\b/.test(normalized)];
      response = `Front windows ${change[1] ? "rolled down" : "closed"}.`;
    } else if (/\b(wipers?)\b/.test(normalized)) {
      change = ["wipers", !/\b(off|stop)\b/.test(normalized)];
      response = `Wipers ${change[1] ? "turned on" : "turned off"}.`;
    } else if (/\b(climate|ac|a\/c|heat)\b/.test(normalized)) {
      change = ["climate", !/\b(off|stop)\b/.test(normalized)];
      response = `Climate control ${change[1] ? "turned on" : "turned off"}.`;
    } else if (/\b(fuel|gas|range)\b/.test(normalized)) {
      response = "Fuel is at 68% — about 214 miles of estimated range.";
    } else if (/\b(status|diagnostic|check)\b/.test(normalized)) {
      response = `Vehicle status: engine ${vehicle.engine ? "running" : "off"}, doors ${vehicle.locked ? "locked" : "unlocked"}, fuel 68%.`;
    }

    if (change) {
      setVehicle((current) => ({ ...current, [change[0]]: change[1] }));
      const control = controls.find((item) => item.key === change[0]);
      const title =
        change[0] === "locked"
          ? change[1]
            ? "Doors locked"
            : "Doors unlocked"
          : `${control.label} ${change[1] ? "turned on" : "turned off"}`;
      setActivities((current) => [{ title, time: "Just now", icon: "✓" }, ...current].slice(0, 3));
    }
    setNotice(response);
    setPrompt("");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Trailhead home">
          <span className="brand-mark">T</span>
          <span>trailhead<span className="brand-dot">.</span></span>
        </a>
        <div className="garage-label">YOUR GARAGE</div>
        <button className="vehicle-switcher">
          <span className="switcher-icon">H</span>
          <span className="switcher-copy"><strong>Hyundai i20</strong><small>2019 · 5-door hatchback</small></span>
          <span className="chevron">⌄</span>
        </button>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              className={`nav-item ${activeNav === item.label ? "selected" : ""}`}
              key={item.label}
              aria-current={activeNav === item.label ? "page" : undefined}
              onClick={() => navigateTo(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{automations.filter((automation) => automation.enabled).length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <span className="support-icon">✳</span>
            <strong>Made for the road less ordinary.</strong>
            <span>Your Hyundai, a little more capable.</span>
          </div>
          <button className="profile-button">
            <span className="avatar">S</span>
            <span className="profile-copy"><strong>Simon Tine</strong><small>Personal garage</small></span>
            <span className="chevron">···</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Garage</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div>
          <div className="topbar-right">
            <span className="connection"><i /> Connected</span>
            <button className="icon-button" aria-label="Notifications">♧<span className="notification-dot" /></button>
            <span className="topbar-divider" />
            <span className="date-label">Thursday, December 3</span>
          </div>
        </header>

        <div className={`page-wrap page-${activeNav.toLowerCase().replace(/\s+/g, "-")}`}>
          <section className="welcome-row">
            <div>
              <p className="eyebrow">GOOD MORNING, SIMON <span>✦</span></p>
              <h1>Your i20, <em>in sync.</em></h1>
              <p className="subtitle">A little more intelligence for the road ahead.</p>
            </div>
            <button className="outline-button" onClick={() => setNotice("Vehicle diagnostics are up to date.")}>
              <span>↻</span> Run diagnostics
            </button>
          </section>

          <section className="automations-page" aria-label="Automations">
            <div className="automation-heading">
              <span className="section-overline">PERSONALIZED ROUTINES</span>
              <h2>Automations</h2>
              <p>Manage your simulated vehicle routines.</p>
            </div>
            <div className="automation-list">
              {automations.map((automation) => (
                <article className="automation-card" key={automation.title}>
                  <div className="automation-icon">⌘</div>
                  <div className="automation-copy">
                    <strong>{automation.title}</strong>
                    <p>{automation.description}</p>
                    <small>{automation.enabled ? "Active · simulated" : "Paused"}</small>
                  </div>
                  <button
                    className={`automation-switch ${automation.enabled ? "on" : ""}`}
                    type="button"
                    role="switch"
                    aria-checked={automation.enabled}
                    aria-label={`${automation.enabled ? "Disable" : "Enable"} ${automation.title}`}
                    onClick={() => toggleAutomation(automation.title)}
                  >
                    <i />
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className="hero-grid">
            <article className="vehicle-card">
              <div className="vehicle-card-top">
                <div>
                  <span className="card-kicker">HYUNDAI · 2019</span>
                  <h2>i20</h2>
                </div>
                <span className="status-pill"><i /> {vehicle.engine ? "Engine running" : vehicle.locked ? "Parked & secure" : "Parked · unlocked"}</span>
              </div>
              <div className="vehicle-scene">
                <span className="scene-label">5-DOOR HATCHBACK <b>·</b> 2019</span>
                <HyundaiModelViewer vehicle={{ ...vehicle, indicator }} />
                <a
                  className="model-credit"
                  href="https://sketchfab.com/3d-models/hyundai-i20-2019-eaf554e026c146d0b5011a88bd48548a"
                  target="_blank"
                  rel="noreferrer"
                >
                  Model by SQUIR3D · Sketchfab
                </a>
                <span className="scene-coordinate">37°46'49.2"N&nbsp;&nbsp; 122°25'09.7"W</span>
              </div>
              <div className="vehicle-card-footer">
                <div className="location-info"><span className="pin">⌖</span><span><strong>San Francisco, CA</strong><small>Last parked · 9 min ago</small></span></div>
                <button className="text-button" onClick={() => setNotice("Map preview is simulated in this prototype.")}>View location <span>↗</span></button>
              </div>
            </article>

            <article className="assistant-card">
              <div className="assistant-heading">
                <div className="ai-orb">✳</div>
                <div><span className="card-kicker">TRAILHEAD AI</span><h2>What can I do for you?</h2></div>
              </div>
              <p className="assistant-description">Your Hyundai is listening. Try a command or ask about your vehicle.</p>
              <div className="suggestion-row">
                {["Start the engine", "Check fuel"].map((item) => (
                  <button className="suggestion-chip" key={item} onClick={() => sendCommand(item)}>{item}<span>↗</span></button>
                ))}
              </div>
              <form className="command-form" onSubmit={(event) => { event.preventDefault(); sendCommand(); }}>
                <input
                  aria-label="Ask Trailhead AI"
                  placeholder="Ask anything about your Hyundai..."
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                />
                <button aria-label="Send command" type="submit">↑</button>
              </form>
              <div className="assistant-foot"><span className="privacy-lock">⌑</span> Commands are processed locally in this demo</div>
              {notice && <div className="assistant-response" role="status"><span>✳</span>{notice}</div>}
            </article>
          </section>

          <section className="section-heading">
            <div><span className="section-overline">AT YOUR FINGERTIPS</span><h2>{activeNav === "Overview" ? "Quick controls" : "Vehicle controls"}</h2></div>
            <button className="text-button" onClick={() => navigateTo("Vehicle")}>All vehicle controls <span>→</span></button>
          </section>

          <section className="controls-grid" aria-label="Vehicle controls">
            {controls.map((control) => {
              const isActive = control.key === "locked" ? vehicle.locked : vehicle[control.key];
              return (
                <button className={`control-card ${isActive ? "is-active" : ""}`} key={control.key} aria-pressed={isActive} onClick={() => toggleControl(control.key)}>
                  <span className={`control-icon icon-${control.key}`}>{control.icon}</span>
                  <span className="control-copy"><strong>{control.label}</strong><small>{control.key === "locked" ? (isActive ? "Locked" : "Unlocked") : control.key === "windows" ? (isActive ? "Down" : "Closed") : isActive ? "On" : "Off"}</small></span>
                  <span className={`toggle ${isActive ? "on" : ""}`}><i /></span>
                </button>
              );
            })}
          </section>

          <section className="comfort-grid">
            <article className="climate-card">
              <div className="panel-heading">
                <div><span className="section-overline">CABIN COMFORT · SIMULATED</span><h2>Climate control</h2></div>
                <button className={`panel-power ${vehicle.climate ? "active" : ""}`} aria-pressed={vehicle.climate} onClick={() => toggleControl("climate")}>
                  {vehicle.climate ? "On" : "Off"} <span>⏻</span>
                </button>
              </div>
              <div className="climate-settings">
                <div className="temperature-setting">
                  <span className="setting-label">TARGET TEMPERATURE</span>
                  <div className="stepper">
                    <button aria-label="Decrease temperature" disabled={temperature <= 16} onClick={() => setTemperature((value) => value - 1)}>−</button>
                    <strong>{temperature}<span>°C</span></strong>
                    <button aria-label="Increase temperature" disabled={temperature >= 30} onClick={() => setTemperature((value) => value + 1)}>+</button>
                  </div>
                  <small>Adjustable from 16°C to 30°C</small>
                </div>
                <div className="air-settings">
                  <div>
                    <span className="setting-label">MODE</span>
                    <div className="segmented-control" aria-label="Climate mode">
                      {["Auto", "Cool", "Heat"].map((mode) => (
                        <button key={mode} className={climateMode === mode ? "selected" : ""} aria-pressed={climateMode === mode} onClick={() => setClimateMode(mode)}>{mode}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="setting-label">FAN SPEED <b>{fanSpeed} / 4</b></span>
                    <input className="fan-slider" type="range" min="1" max="4" value={fanSpeed} aria-label="Fan speed" onChange={(event) => setFanSpeed(Number(event.target.value))} />
                  </div>
                </div>
              </div>
              <p className="panel-hint">Settings are simulated{vehicle.climate ? "." : " · Turn climate on to apply them."}</p>
            </article>

            <article className="indicators-card">
              <div className="panel-heading"><div><span className="section-overline">VEHICLE STATUS · SIMULATED</span><h2>Car indicators</h2></div><span className="live-tag">DEMO</span></div>
              <div className="indicator-controls" aria-label="Turn signals and hazard lights">
                <button className={indicator === "left" ? "selected" : ""} aria-pressed={indicator === "left"} onClick={() => toggleIndicator("left")}><span>←</span> Left</button>
                <button className={indicator === "hazard" ? "selected hazard" : ""} aria-pressed={indicator === "hazard"} onClick={() => toggleIndicator("hazard")}><span>△</span> Hazards</button>
                <button className={indicator === "right" ? "selected" : ""} aria-pressed={indicator === "right"} onClick={() => toggleIndicator("right")}><span>→</span> Right</button>
              </div>
              <div className="indicator-status" aria-label="Dashboard status indicators">
                <div><span className={`status-symbol ${vehicle.engine ? "lit" : ""}`}>◉</span><span>Engine<small>{vehicle.engine ? "Running" : "Off"}</small></span></div>
                <div><span className={`status-symbol ${!vehicle.locked ? "warning" : "lit"}`}>▣</span><span>Doors<small>{vehicle.locked ? "Locked" : "Unlocked"}</small></span></div>
                <div><span className={`status-symbol ${vehicle.headlights ? "lit" : ""}`}>☼</span><span>Lights<small>{vehicle.headlights ? "On" : "Off"}</small></span></div>
                <div><span className="status-symbol lit">✓</span><span>Diagnostics<small>No simulated alerts</small></span></div>
              </div>
              <p className="panel-hint">Indicators reflect this demo, not actual vehicle warnings.</p>
            </article>
          </section>

          <section className="lower-grid">
            <article className="telemetry-card">
              <div className="panel-heading"><div><span className="section-overline">LIVE VEHICLE DATA</span><h2>At a glance</h2></div><span className="live-tag"><i /> LIVE</span></div>
              <div className="metrics-grid">
                <div className="metric">
                  <span className="metric-label">FUEL LEVEL <span>⌄</span></span>
                  <div className="metric-value">68<span>%</span></div>
                  <div className="meter"><i style={{ width: "68%" }} /></div>
                  <small>~214 mi range</small>
                </div>
                <div className="metric">
                  <span className="metric-label">BATTERY</span>
                  <div className="metric-value">14.2<span>V</span></div>
                  <div className="metric-note"><span className="tiny-check">✓</span> Healthy</div>
                </div>
                <div className="metric">
                  <span className="metric-label">COOLANT</span>
                  <div className="metric-value">91<span>°C</span></div>
                  <div className="metric-note"><span className="tiny-check">✓</span> Normal range</div>
                </div>
                <div className="metric">
                  <span className="metric-label">ODOMETER</span>
                  <div className="metric-value">184,290<span> km</span></div>
                  <div className="metric-note">Last synced today</div>
                </div>
              </div>
            </article>
            <article className="activity-card">
              <div className="panel-heading"><div><span className="section-overline">RECENT UPDATES</span><h2>Activity</h2></div><button className="more-button" aria-label="More activity">···</button></div>
              <div className="activity-list">
                {activities.map((activity, index) => (
                  <div className="activity-item" key={`${activity.title}-${index}`}>
                    <span className="activity-icon">{activity.icon}</span>
                    <span className="activity-title">{activity.title}</span>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>
          <footer className="disclaimer"><span>ⓘ</span> Concept interface · Vehicle controls and telemetry shown here are simulated.</footer>
        </div>
      </main>
      <div className="mobile-nav">
        {navItems.slice(0, 4).map((item) => (
          <button className={activeNav === item.label ? "selected" : ""} key={item.label} aria-current={activeNav === item.label ? "page" : undefined} onClick={() => navigateTo(item.label)}>
            <span>{item.icon}</span><small>{item.label}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
