
import { calculatePair, sortResults } from "./calculator.js";

const results = [];

const $ = (id) => document.getElementById(id);

// Préparer le bouton d'export PDF
function createPrintButton() {
  if (document.getElementById("printPDF")) return;

  const button = document.createElement("button");
  button.id = "printPDF";
  button.textContent = "Exporter le classement en PDF";
  button.type = "button";

  button.style.padding = "12px 18px";
  button.style.margin = "12px 0";
  button.style.border = "none";
  button.style.borderRadius = "8px";
  button.style.background = "#16a34a";
  button.style.color = "white";
  button.style.fontWeight = "bold";
  button.style.cursor = "pointer";

  const ranking = $("ranking");
  ranking.parentElement.insertBefore(button, ranking);

  button.addEventListener("click", () => {
    window.print();
  });
}

// Style spécial pour l'impression PDF
function addPrintStyles() {
  if (document.getElementById("printStyles")) return;

  const style = document.createElement("style");
  style.id = "printStyles";

  style.textContent = `
    @media print {
      body {
        background: white !important;
        color: black !important;
        font-size: 12px;
      }

      button, input, select, #calculate, #printPDF,
      #error {
        display: none !important;
      }

      #ranking {
        width: 100%;
        overflow: visible !important;
      }

      table {
        width: 100% !important;
        border-collapse: collapse !important;
      }

      th, td {
        border: 1px solid #555 !important;
        color: black !important;
        padding: 7px !important;
        text-align: center;
      }

      th {
        background: #e5e7eb !important;
      }

      h1, h2, h3 {
        color: black !important;
      }

      @page {
        size: landscape;
        margin: 12mm;
      }
    }
  `;

  document.head.appendChild(style);
}

// Calculer un résultat
$("calculate").addEventListener("click", () => {
  $("error").classList.add("hidden");

  try {
    const pair = $("pair").value;
    const opening = $("opening").value;
    const closing = $("closing").value;
    const timeframe = $("timeframe").value;

    const result = calculatePair(
      pair,
      opening,
      closing,
      timeframe
    );

    results.push(result);

    displayResult(result);
    displayRanking();

  } catch (error) {
    $("error").textContent = error.message;
    $("error").classList.remove("hidden");
    $("result").classList.add("hidden");
  }
});

// Récupérer le nom de la tendance
function getTrendName(r) {
  if (r.classification) return r.classification;

  if (r.winner?.classification) {
    return r.winner.classification;
  }

  if (Array.isArray(r.winners)) {
    return r.winners
      .map(w => w.classification)
      .filter(Boolean)
      .join(" / ");
  }

  if (Array.isArray(r.matches)) {
    return r.matches
      .map(w => w.classification)
      .filter(Boolean)
      .join(" / ");
  }

  return "Non déterminée";
}

// Afficher le résultat individuel
function displayResult(r) {
  $("result").classList.remove("hidden");

  $("resultContent").innerHTML = `
    <p><strong>Paire :</strong> ${r.pair}</p>
    <p><strong>Timeframe :</strong> ${r.timeframe}</p>
    <p><strong>VT :</strong> ${Number(r.VT).toFixed(5)}</p>
    <p><strong>F :</strong> ${Number(r.F).toFixed(2)} %</p>
    <p><strong>VL :</strong> ${Number(r.VL).toFixed(2)}</p>
    <p><strong>Nature de la tendance :</strong>
      ${getTrendName(r)}
    </p>
    <p><strong>Proximité :</strong>
      ${Number(r.proximity).toFixed(2)} %
    </p>
  `;
}

// Afficher le classement
function displayRanking() {
  const sorted = sortResults(results);

  $("ranking").innerHTML = `
    <h3>BBH FX - Classement</h3>
    <table>
      <thead>
        <tr>
          <th>Rang</th>
          <th>Paire</th>
          <th>Timeframe</th>
          <th>VT</th>
          <th>F (%)</th>
          <th>VL</th>
          <th>Nature de la tendance</th>
          <th>Proximité (%)</th>
        </tr>
      </thead>
      <tbody>
        ${sorted.map((r, index) => `
          <tr>
            <td>${index + 1}</td>
            <td>${r.pair}</td>
            <td>${r.timeframe}</td>
            <td>${Number(r.VT).toFixed(5)}</td>
            <td>${Number(r.F).toFixed(2)}</td>
            <td>${Number(r.VL).toFixed(2)}</td>
            <td>${getTrendName(r)}</td>
            <td>${Number(r.proximity).toFixed(2)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// Initialisation
createPrintButton();
addPrintStyles();
