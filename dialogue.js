import { useEffect, useRef, useState } from 'react';

export const LINES = [
  'sex sex sex sex ',
  'Mujhe khelna hai!',
'sex karwa do na ek baar',
  'Arre hato, laand pe mujhe khelna hai!',
  'Bhai, meri bhi koi value hai!',
  'Itne mein toh main baat bhi nahi karta!',
  'Rate kam nahi hoga, samjhe?',
  'Customer hai ya gareeb aadmi?',
  'Aakhri offer hai, soch le!',
  'Paisa nikaal, phir baat kar!',
  'Hakim se bargain? Itni himmat!',
  'Mere ek thumke ki keemat tum kya jaano!',
  'Yeh jacket ka EMI kaun bharega?',
  'Nagin dance ka extra charge lagega!',
  'Phupha ji ko manana? Woh alag package hai!',
  'DJ hoon, daan-peti nahi!',
];

/** Random line that isn't one of the last few used. */
export function pickLine(recent) {
  const pool = LINES.filter((l) => !recent.includes(l));
  return pool[Math.floor(Math.random() * pool.length)];
}

/** Speaks a new line every 5–8 seconds. A game reaction restarts the timer. */
export function useDialogue(reaction, key) {
  const [line, setLine] = useState(() => reaction || pickLine([]));
  const recent = useRef([]);
  useEffect(() => {
    if (reaction) setLine(reaction);
    let t;
    const schedule = () => {
      t = setTimeout(() => {
        const next = pickLine(recent.current);
        recent.current = [next, ...recent.current].slice(0, 5);
        setLine(next);
        schedule();
      }, 5000 + Math.random() * 3000);
    };
    schedule();
    return () => clearTimeout(t);
  }, [reaction, key]);
  return line;
}
