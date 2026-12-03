
import {
  REFERENCES,
  FL_REFERENCES,
  TIMEFRAMES
} from "./references.js";

const PAIRS = [
  "USDJPY",
  "EURJPY",
  "GBPJPY",
  "CHFJPY",
  "CADJPY",
  "AUDJPY",
  "NZDJPY"
];

function toNumber(value) {
  return Number(String(value).replace(",", "."));
}

// Proximité exprimée en pourcentage
function calculateProximity(actual, reference) {
  if (
    !Number.isFinite(actual) ||
    !Number.isFinite(reference) ||
    reference <= 0
  ) {
    return null;
  }

  return Math.max(
    0,
    Math.min(
      100,
      (1 - Math.abs(actual - reference) / reference) * 100
    )
  );
}

export function calculatePair(pair, opening, closing, timeframe) {
  pair = pair.trim().toUpperCase();

  const O = toNumber(opening);
  const C = toNumber(closing);

  if (!PAIRS.includes(pair)) {
    throw new Error("Paire non autorisée : seules les paires JPY sont acceptées.");
  }

  if (!Number.isFinite(O) || !Number.isFinite(C) || O <= 0) {
    throw new Error("Prix d'ouverture ou de clôture invalide.");
  }

  if (!TIMEFRAMES[timeframe]) {
    throw new Error("Timeframe invalide.");
  }

  const currency = pair.replace("JPY", "");

  const VT = C - O;
  const F = (VT / O) * 100;
  const UT = TIMEFRAMES[timeframe].minutes;

  if (F === 0) {
    throw new Error("Variation nulle : VL ne peut pas être calculée.");
  }

  const VL = (VT * UT / F) * 100;

  const referenceVL = REFERENCES[currency]?.[timeframe];
  const referenceFL = FL_REFERENCES[currency]?.[timeframe];

  if (!referenceVL || !referenceFL) {
    throw new Error("Références Excel introuvables.");
  }

  const categories = [
    {
      name: "Tendance",
      key: "tendance"
    },
    {
      name: "Tendance de fond",
      key: "tendanceFond"
    },
    {
      name: "Renversement des prix",
      key: "renversement"
    }
  ];

  const comparisons = categories.map(category => {
    const refFL = referenceFL[category.key];
    const refVL = referenceVL[category.key];

    const proximityFL = calculateProximity(
      Math.abs(F),
      refFL
    );

    const proximityVL = calculateProximity(
      VL,
      refVL
    );

    if (proximityFL === null || proximityVL === null) {
      return null;
    }

    const globalScore = (
      proximityFL * 0.50 +
      proximityVL * 0.50
    );

    return {
      name: category.name,
      referenceFL: refFL,
      referenceVL: refVL,
      proximityFL,
      proximityVL,
      globalScore
    };
  }).filter(Boolean);

  if (comparisons.length === 0) {
    throw new Error("Aucune référence FL et VL exploitable.");
  }

  const bestScore = Math.max(
    ...comparisons.map(item => item.globalScore)
  );

  const winners = comparisons.filter(
    item => Math.abs(item.globalScore - bestScore) < 1e-9
  );

  const selected = winners[0];

  return {
    pair,
    currency,
    timeframe,
    opening: O,
    closing: C,
    VT,
    F,
    UT,
    VL,

    classification: winners.map(item => item.name),

    proximityFL: selected.proximityFL,
    proximityVL: selected.proximityVL,
    proximity: selected.globalScore,

    referenceFL: selected.referenceFL,
    referenceVL: selected.referenceVL,

    comparisons
  };
}

// Classement décroissant selon F
export function sortResults(results) {
  return [...results].sort((a, b) => b.F - a.F);
}
