import React, { useCallback, useEffect, useState } from 'react';
import Welcome from './components/Welcome.jsx';
import StartGame from './components/StartGame.jsx';
import Bargain from './components/Bargain.jsx';
import Deal from './components/Deal.jsx';
import { newGame } from './logic.js';
import { setMuted, sfx, unlock } from './sound.js';

export default function App({ saved }) {
  const [screen, setScreen] = useState(saved?.screen || 'welcome');
  const [game, setGame] = useState(() => saved?.game || newGame());
  const [mute, setMute] = useState(saved?.mute || false);

  useEffect(() => { setMuted(mute); }, [mute]);
  useEffect(() => { window.claude?.hot?.snapshot(() => ({ screen, game, mute })); }, [screen, game, mute]);
  useEffect(() => {
    const go = () => unlock(); // iOS only starts audio from a touch
    window.addEventListener('pointerup', go);
    window.addEventListener('touchend', go);
    return () => { window.removeEventListener('pointerup', go); window.removeEventListener('touchend', go); };
  }, []);

  const go = (s) => { unlock(); sfx('tap'); setScreen(s); };
  const restart = () => { setGame(newGame()); go('play'); };
  const onDeal = useCallback(() => setScreen('deal'), []);

  return (
    <div className="app">
      <button className="mute" aria-label={mute ? 'Unmute sound' : 'Mute sound'} aria-pressed={mute} onClick={() => { unlock(); setMute(!mute); }}>{mute ? '🔇' : '🔊'}</button>
      {screen === 'welcome' && <Welcome onNext={() => go('start')} />}
      {screen === 'start' && <StartGame onStart={restart} onBack={() => go('welcome')} />}
      {screen === 'play' && <Bargain game={game} setGame={setGame} onDeal={onDeal} />}
      {screen === 'deal' && <Deal game={game} onRestart={restart} onHome={() => go('welcome')} />}
    </div>
  );
}
