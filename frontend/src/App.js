import { useState } from "react";
import axios from "axios";
import "./App.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function App() {

  const [wifi1, setWifi1] = useState("");
  const [wifi2, setWifi2] = useState("");
  const [wifi3, setWifi3] = useState("");

  const [locationData, setLocationData] = useState(null);

  const predictLocation = async () => {
    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          wifi1: Number(wifi1),
          wifi2: Number(wifi2),
          wifi3: Number(wifi3),
        }
      );

      setLocationData(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  // Fake live graph data
  const graphData = [
    { time: "10:18", signal: -50 },
    { time: "10:19", signal: -62 },
    { time: "10:20", signal: -48 },
    { time: "10:21", signal: -70 },
    { time: "10:22", signal: -58 },
    { time: "10:23", signal: -45 },
  ];

  return (
    <div className="app">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>📶 WiFi Positioning</h2>

        <ul>
          <li className="active-menu">
            Dashboard
          </li>

          <li>Live Tracking</li>
          <li>Heatmap</li>
          <li>Analytics</li>
          <li>Devices</li>
          <li>History</li>
          <li>Alerts</li>
          <li>Settings</li>
        </ul>

        <div className="system-status">
          <h3>System Status</h3>

          <p>WiFi Scanners: 5</p>
          <p>Active Users: 12</p>
          <p>Accuracy: 2.4m</p>
          <p>Last Update: 2 sec ago</p>
        </div>

      </div>

      {/* Main */}
      <div className="main">

        <div className="topbar">
          <h1>
            Real-Time Indoor Tracking
          </h1>

          <p className="online">
            🟢 System Online
          </p>
        </div>

        <div className="dashboard">

          {/* Center Panel */}
          <div className="map-section">

            <h3>
              Indoor Building Map
            </h3>

            <div className="building-map">

              <div
                className={`room ${
                  locationData?.room === "Lab1"
                    ? "active-room"
                    : ""
                }`}
              >
                Lab 1
              </div>

              <div className="room">
                Cafeteria
              </div>

              <div
                className={`room ${
                  locationData?.room === "Lab2"
                    ? "active-room"
                    : ""
                }`}
              >
                Lab 2
              </div>

              <div className="room">
                Office
              </div>

              <div
                className={`room library ${
                  locationData?.room === "Library"
                    ? "active-room"
                    : ""
                }`}
              >
                Library
              </div>

              {/* Moving Dot */}
              <div
                className={`moving-dot ${
                  locationData?.room === "Lab1"
                    ? "dot-lab1"
                    : locationData?.room === "Lab2"
                    ? "dot-lab2"
                    : locationData?.room === "Library"
                    ? "dot-library"
                    : ""
                }`}
              ></div>

            </div>

            {/* Prediction Inputs */}
            <div className="prediction-box">

              <input
                type="number"
                placeholder="WiFi 1 Signal"
                onChange={(e) =>
                  setWifi1(e.target.value)
                }
              />

              <input
                type="number"
                placeholder="WiFi 2 Signal"
                onChange={(e) =>
                  setWifi2(e.target.value)
                }
              />

              <input
                type="number"
                placeholder="WiFi 3 Signal"
                onChange={(e) =>
                  setWifi3(e.target.value)
                }
              />

              <button
                onClick={predictLocation}
              >
                Predict Position
              </button>

            </div>

            {/* Live Activity Graph */}
            <div className="graph-card">

              <h3>
                Live RSSI Activity
              </h3>

              <ResponsiveContainer
                width="100%"
                height={250}
              >
                <LineChart data={graphData}>

                  <XAxis
                    dataKey="time"
                    stroke="#fff"
                  />

                  <YAxis stroke="#fff" />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="signal"
                    stroke="#3b82f6"
                    strokeWidth={3}
                  />

                </LineChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Right Panel */}
          <div className="right-panel">

            {/* Position Card */}
            <div className="card">

              <h3>
                📍 Current Position
              </h3>

              <h2>Abhay</h2>

              <p>
                Building:
                <span className="green">
                  {" "}
                  {locationData?.building ||
                    "Unknown"}
                </span>
              </p>

              <p>
                Floor:
                <span className="green">
                  {" "}
                  {locationData?.floor ||
                    "--"}
                </span>
              </p>

              <p>
                Room:
                <span className="green">
                  {" "}
                  {locationData?.room ||
                    "Unknown"}
                </span>
              </p>

              <p>
                Confidence:
                <span className="green">
                  {" "}
                  {locationData?.confidence ||
                    "--"}
                  %
                </span>
              </p>

              <p>
                Method:
                <span className="green">
                  {" "}
                  {locationData?.method ||
                    "--"}
                </span>
              </p>

              <p>
                Last Update:
                {" "}2 sec ago
              </p>

            </div>

            {/* Signal Strength */}
            <div className="card">

              <h3>
                📶 Signal Strength
                (RSSI)
              </h3>

              <p>
                WiFi1 - {wifi1} dBm
              </p>

              <div className="bar">
                <div
                  className="fill"
                  style={{
                    width:
                      `${Math.abs(wifi1) || 0}%`
                  }}
                ></div>
              </div>

              <p>
                WiFi2 - {wifi2} dBm
              </p>

              <div className="bar">
                <div
                  className="fill yellow"
                  style={{
                    width:
                      `${Math.abs(wifi2) || 0}%`
                  }}
                ></div>
              </div>

              <p>
                WiFi3 - {wifi3} dBm
              </p>

              <div className="bar">
                <div
                  className="fill red"
                  style={{
                    width:
                      `${Math.abs(wifi3) || 0}%`
                  }}
                ></div>
              </div>

            </div>

            {/* Movement History */}
            <div className="card">

              <h3>
                Recent Movements
              </h3>

              <p>
                Now →
                {" "}
                {locationData?.room ||
                  "Unknown"}
              </p>

              <p>
                2 min ago → Lab2
              </p>

              <p>
                5 min ago → Office
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default App;