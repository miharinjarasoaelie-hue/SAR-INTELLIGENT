
import { REFERENCES, TIMEFRAMES } from "./references.js";

const PAIRS = [
  "USDJPY",
  "EURJPY",
  "GBPJPY",
  "CHFJPY",
  "CADJPY",
  "AUDJPY",
  "NZDJPY"
];

// Conversion des saisies en nombres
function toNumber(value) {
  return Number(String(value).replace(",", "."));
}

// Calcul et classification d'une paire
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

  // Identification de la devise
  const currency = pair.replace("JPY", "");

  // Calculs
  const VT = C - O;
  const F = (VT / O) * 100;
  const UT = TIMEFRAMES[timeframe].minutes;

  if (F === 0) {
    throw new Error("Variation nulle : VL ne peut pas être calculée.");
  }

  const VL = (VT * UT / F) * 100;

  // Recherche des références Excel
  const reference = REFERENCES[currency]?.[timeframe];

  if (!reference) {
    throw new Error("Référence Excel introuvable.");
  }

  const candidates = [
    { name: "Tendance", value: reference.tendance },
    { name: "Tendance de fond", value: reference.tendanceFond },
    { name: "Renversement des prix", value: reference.renversement }
  ].filter(item =>
    Number.isFinite(item.value) && item.value > 0
  );

  if (candidates.length === 0) {
    throw new Error("Aucune référence VL disponible.");
  }

  // Recherche de la référence la plus proche
  const comparisons = candidates.map(item => ({
    ...item,
    difference: Math.abs(VL - item.value)
  }));

  const minimum = Math.min(
    ...comparisons.map(item => item.difference)
  );

  // Gestion des égalités
  const winners = comparisons.filter(
    item => Math.abs(item.difference - minimum) < 1e-9
  );

  const selected = winners[0];

  // Proximité numérique
  const proximity = Math.max(
    0,
    Math.min(100, (1 - selected.difference / selected.value) * 100)
  );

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
    referenceVL: selected.value,
    difference: selected.difference,
    proximity
  };
}

// Classement décroissant selon F
export function sortResults(results) {
  return [...results].sort((a, b) => b.F - a.F);
}
