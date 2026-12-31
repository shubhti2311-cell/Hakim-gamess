import React from 'react';
import Hakim from './Hakim.jsx';

export default function Welcome({ onNext }) {
  return (
    <main className="screen split">
      <header className="title">
        <h1>HAKIM</h1>
        <p>THE BARGAINING LEGEND</p>
      </header>
      <Hakim mood="smug" />
      <div className="actions">
        <p className="tag">Wedding DJ. Dancer. Menace to your budget.</p>
        <button className="btn gold" onClick={onNext}>Hakim se milo →</button>
      </div>
    </main>
  );
}
