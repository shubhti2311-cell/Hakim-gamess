import React from 'react';
import face from '../hakim.webp';

const SEQUINS = Array.from({ length: 70 }, (_, i) => [45 + ((i * 73) % 310), 345 + ((i * 41) % 95), i % 4]);
const BOA = Array.from({ length: 13 }, (_, i) => i);
const EMOTE = { angry: ['💢', '🔥'], drama: ['💧', '🎻'], happy: ['✨', '🤑'], smug: ['✨', '🎵'] };

/** The photo pixels are never redrawn: the head is only moved and tilted. */
export default function Hakim({ mood = 'smug', beat = 0 }) {
  return (
    <div className="hakim-fit">
      <div className={`hakim ${mood}`}>
        <div key={mood + beat} className="hakim-move">
          <svg viewBox="0 0 400 440" className="layer" aria-hidden="true">
            <defs>
              <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff2e93" /><stop offset=".5" stopColor="#8b2cf5" /><stop offset="1" stopColor="#00c2d1" />
              </linearGradient>
            </defs>
            <path d="M22 440 Q34 342 122 317 L164 302 H236 L278 317 Q366 342 378 440Z" fill="url(#jacket)" />
            {SEQUINS.map(([x, y, k]) => (
              <circle key={x + '-' + y} cx={x} cy={y} r={2 + (k % 2)} className={`sequin s${k}`} />
            ))}
          </svg>
          <img className="face" src={face} alt="Hakim" draggable="false" />
          <svg viewBox="0 0 400 440" className="layer" aria-hidden="true">
            <path d="M140 318 Q200 362 260 318 L272 345 L214 440 H186 L128 345Z" fill="#171026" />
            <path d="M142 314 L100 340 L150 362 L135 374 L190 440 L180 385Z M258 314 L300 340 L250 362 L265 374 L210 440 L220 385Z" fill="#ffd23f" stroke="#b77900" strokeWidth="3" />
            <path d="M150 335 Q200 430 250 335" fill="none" stroke="#ffd23f" strokeWidth="9" strokeDasharray="9 3" strokeLinecap="round" />
            <circle cx="200" cy="395" r="23" fill="#ffd23f" stroke="#b77900" strokeWidth="4" />
            <text x="200" y="405" textAnchor="middle" fontSize="29" fontWeight="900" fill="#5a3600">₹</text>
            {BOA.map((i) => (
              <g key={i} className="feather">
                <circle cx={40 + i * 5.5} cy={430 - i * 8} r="17" fill={i % 2 ? '#ff5fb0' : '#ff8fca'} />
                <circle cx={360 - i * 5.5} cy={430 - i * 8} r="17" fill={i % 2 ? '#ff8fca' : '#ff5fb0'} />
              </g>
            ))}
          </svg>
        </div>
        <span className="emote left" key={'l' + mood + beat}>{EMOTE[mood][0]}</span>
        <span className="emote right" key={'r' + mood + beat}>{EMOTE[mood][1]}</span>
      </div>
    </div>
  );
}
