import React, { useEffect, useState } from 'react';
import Hakim from './Hakim.jsx';
import { useDialogue } from '../dialogue.js';
import { acceptAsk, flatter, inr, makeOffer, nextMin, STEP } from '../logic.js';
import { sfx } from '../sound.js';

export default function Bargain({ game, setGame, onDeal }) {
  const min = nextMin(game);
  const clamp = (v) => Math.min(game.ask, Math.max(min, v));
  const [amount, setAmount] = useState(() => clamp(15000));
  const [beat, setBeat] = useState(0);
  const value = clamp(amount);
  const line = useDialogue(game.say, beat);
  const done = game.deal !== null;

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(onDeal, 1800);
    return () => clearTimeout(t);
  }, [done, onDeal]);

  const play = (next) => {
    setGame(next);
    setBeat((b) => b + 1);
    setAmount(Math.max(nextMin(next), Math.round((next.last + (next.ask - next.last) * 0.3) / STEP) * STEP));
    sfx(next.deal !== null ? 'win' : next.mood);
  };

  return (
    <main className="screen bargain">
      <div className="hud">
        <div><small>Hakim's price</small><strong key={game.ask} className="ask">{inr(game.ask)}</strong></div>
        <div className="patience">
          <small>Round {game.round} · Patience</small>
          <div className="meter"><i style={{ width: game.patience + '%' }} /></div>
        </div>
      </div>
      <div className="stage">
        <div className="bubble-row" aria-live="polite"><p key={line + beat} className="bubble">{line}</p></div>
        <Hakim mood={game.mood} beat={beat} />
      </div>
      <div className="panel">
        <p className="note">{done ? '🎉 DEAL LOCKED!' : game.note}</p>
        <div className="stepper">
          <button className="btn round" aria-label="Lower offer" disabled={done || value <= min} onClick={() => { setAmount(clamp(value - STEP)); sfx('tap'); }}>−</button>
          <output><small>Your offer</small>{inr(value)}</output>
          <button className="btn round" aria-label="Raise offer" disabled={done || value >= game.ask} onClick={() => { setAmount(clamp(value + STEP)); sfx('tap'); }}>+</button>
        </div>
        <input type="range" aria-label="Offer amount" min={min} max={game.ask} step={STEP} value={value} disabled={done || min >= game.ask} onChange={(e) => setAmount(+e.target.value)} />
        <button className="btn gold" disabled={done} onClick={() => play(makeOffer(game, value))}>Offer bhejo 💸</button>
        <div className="row">
          <button className="btn green" disabled={done} onClick={() => play(acceptAsk(game))}>Accept {inr(game.ask)}</button>
          <button className="btn pink" disabled={done || !game.flattery} onClick={() => play(flatter(game))}>🧈 Makkhan ({game.flattery})</button>
        </div>
      </div>
    </main>
  );
}
