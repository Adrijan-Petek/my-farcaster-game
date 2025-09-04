import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { sdk } from "@farcaster/miniapp-sdk";

function App() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    async function init() {
      console.log("🎮 Farcaster Game initializing...");
      await sdk.actions.ready();
    }
    init();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-yellow-50 to-white text-center">
      <img src="/icon.png" alt="logo" className="w-24 h-24 mb-4 rounded-xl shadow" />
      <h1 className="text-3xl font-bold text-yellow-600">🐱 Clicker Cat Game</h1>
      <p className="mt-2 text-gray-700">Tap the cat to earn points!</p>

      <div className="mt-6">
        <button
          onClick={() => setScore(score + 1)}
          className="px-6 py-6 bg-pink-200 hover:bg-pink-300 rounded-full shadow-lg text-5xl transition"
        >
          🐱
        </button>
      </div>

      <p className="mt-6 text-2xl font-semibold text-purple-700">Score: {score}</p>

      <button
        onClick={() => sdk.actions.openUrl("https://github.com/")}
        className="mt-6 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow"
      >
        🔗 Visit GitHub
      </button>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
