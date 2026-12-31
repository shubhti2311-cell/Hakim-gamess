import React from 'react';
import Hakim from './Hakim.jsx';
import { inr, START_ASK } from '../logic.js';

export default function StartGame({ onStart, onBack }) {
  return (
    <main className="screen split">
      <header className="card">
        <h2>The situation</h2>
        <p>Your cousin's sangeet is tonight. The DJ ran away. Only <b>Hakim</b> can save you, for a small fee of {inr(START_ASK)}.</p>
      </header>
      <Hakim mood="drama" />
      <div className="actions">
        <ul className="rules">
          <li>💸 Har naya offer pichhle se zyada</li>
          <li>🧈 2 baar makkhan lagao, price girao</li>
          <li>🤝 Hakim ka price kabhi bhi accept karo</li>
        </ul>
        <button className="btn gold" onClick={onStart}>Start Game 🔥</button>
        <button className="btn ghost" onClick={onBack}>Back</button>
      </div>
    </main>
  );
}
