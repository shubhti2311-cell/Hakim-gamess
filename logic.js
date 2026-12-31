export const START_ASK = 50000;
export const MIN_OFFER = 5000;
export const STEP = 500;

export const inr = (n) => '₹' + n.toLocaleString('en-IN');
const round500 = (n) => Math.round(n / STEP) * STEP;

export function newGame(rand = Math.random) {
  return {
    ask: START_ASK,
    floor: round500(24000 + rand() * 8000), // Hakim's secret minimum
    last: 0,            // customer's last offer
    round: 0,
    patience: 100,
    flattery: 2,
    deal: null,
    mood: 'smug',
    say: `${inr(START_ASK)}. DJ + dance, full raat. Hakim sasta nahi hai!`,
    note: 'Hakim ka opening price. Apna offer bhejo!',
  };
}

/** Lowest amount the customer may offer next: every offer must go up. */
export const nextMin = (g) => Math.min(g.last ? g.last + STEP : MIN_OFFER, g.ask);

export function makeOffer(g, amount) {
  if (g.deal) return g;
  const offer = Math.min(g.ask, Math.max(nextMin(g), round500(amount)));
  const round = g.round + 1;
  const accept =
    offer >= g.ask ||
    (offer >= g.floor && (offer >= g.ask * 0.9 || round >= 5));
  if (accept) {
    return { ...g, last: offer, round, deal: offer, mood: 'happy',
      say: `Chalo, ${inr(offer)} done! Speaker nikaalo!` };
  }
  if (offer < g.floor * 0.6) {
    const ask = Math.max(g.floor, g.ask - STEP * 2);
    return { ...g, last: offer, round, ask, mood: 'angry',
      patience: Math.max(5, g.patience - 30),
      say: pickReject(offer, round),
      note: `REJECTED! ${inr(offer)} mein sirf ringtone bajegi. Ask: ${inr(ask)}` };
  }
  // Counter: come part of the way down, never below the floor or the offer.
  const gap = g.ask - Math.max(offer, g.floor);
  const ask = Math.max(g.floor, offer, round500(g.ask - Math.max(STEP, gap * 0.35)));
  if (ask <= offer) {
    return { ...g, last: offer, round, ask: offer, deal: offer, mood: 'happy',
      say: `Theek hai, ${inr(offer)}. Dil bada hai mera!` };
  }
  return { ...g, last: offer, round, ask, mood: 'drama',
    patience: Math.max(5, g.patience - 12),
    say: round >= 4 ? `Aakhri offer hai ${inr(ask)}, soch le!` : `Na na na! ${inr(ask)} se neeche dil toot jayega!`,
    note: `Counter offer: ${inr(ask)}` };
}

const REJECTS = [
  'Itne mein toh main baat bhi nahi karta!',
  'Customer hai ya gareeb aadmi?',
  'Hakim se bargain? Itni himmat!',
  'Itne mein toh generator bhi nahi chalega!',
];
const pickReject = (offer, round) => REJECTS[(offer / STEP + round) % REJECTS.length];

export function acceptAsk(g) {
  if (g.deal) return g;
  return { ...g, deal: g.ask, last: g.ask, mood: 'happy', say: `Samajhdaar customer! ${inr(g.ask)} pakka!` };
}

export function flatter(g) {
  if (g.deal || g.flattery < 1) return g;
  const ask = Math.max(g.floor, g.last, g.ask - 2000);
  return { ...g, ask, flattery: g.flattery - 1, mood: 'happy',
    patience: Math.min(100, g.patience + 25),
    say: g.flattery === 2 ? 'Haye! Moves ki tareef? Thoda discount le lo!' : 'Bas bas, sharma gaya main! Aur kam kar diya.',
    note: `Makkhan kaam aaya. Ask: ${inr(ask)}` };
}
