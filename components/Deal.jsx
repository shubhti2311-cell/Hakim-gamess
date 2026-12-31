import React from 'react';
import Hakim from './Hakim.jsx';
import { inr, START_ASK } from '../logic.js';

const RAIN = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37) % 96 + '%', animationDelay: -(i * 0.37) + 's', animationDuration: 2.4 + (i % 5) * 0.4 + 's',
}));

export default function Deal({ game, onRestart, onHome }) {
  const saved = START_ASK - game.deal;
  const rank = saved >= 20000 ? 'Bargain Ustaad 👑' : saved >= 10000 ? 'Solid Negotiator 😎' : saved > 0 ? 'Naram Dil Customer 🥲' : 'Hakim ka Favourite ATM 🏧';
  return (
    <main className="screen split deal">
      <div className="rain" aria-hidden="true">{RAIN.map((s, i) => <span key={i} style={s}>{['💸', '🎉', '🪙', '✨'][i % 4]}</span>)}</div>
      <header className="title"><h2 className="stamp">DEAL DONE!</h2></header>
      <Hakim mood="happy" />
      <div className="actions">
        <div className="card">
          <small>Final negotiated amount</small>
          <strong className="final">{inr(game.deal)}</strong>
          <p>You saved {inr(saved)} in {game.round} round{game.round === 1 ? '' : 's'}.<br /><b>{rank}</b></p>
        </div>
        <button className="btn gold" onClick={onRestart}>Phir se bargain 🔁</button>
        <button className="btn ghost" onClick={onHome}>Home</button>
      </div>
    </main>
  );
}
