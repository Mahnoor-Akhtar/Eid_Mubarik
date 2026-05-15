import React from "react";
import Ballpit from "./Components/Ballpit";
import "./App.css";
import TextPressure from "./Components/TextPressure";
import "./Components/TextPressure.css";


export default function App() {
  const colorfulBalloons = [
    0xFF1493, // Deep Pink
    0xFF69B4, // Hot Pink
    0x00CED1, // Dark Turquoise
    0x00BFFF, // Deep Sky Blue
    0x32CD32, // Lime Green
    0xFFD700, // Gold
    0xFFA500, // Orange
    0xFF6347  // Tomato
  ];

  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative' }}>
      <div className="ballpit-container">
        <Ballpit
          count={100}
          gravity={0.01}
          friction={0.9975}
          wallBounce={0.95}
          followCursor={false}
          colors={colorfulBalloons}
        />
      </div>
      <div className="text-pressure-wrapper">
        <TextPressure
          text="Eid Mubarak"
          width
          weight
          italic
          alpha={false}
          flex
          stroke={false}
          scale
          textColor="#FFFFFF"
          strokeColor="#FF69B4"
          minFontSize={48}
        />
      </div>
    </div>
  );
}
