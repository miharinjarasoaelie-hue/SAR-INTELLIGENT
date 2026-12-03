
import { calculatePair, sortResults } from "./calculator.js";

let results = [];
let selectedTimeframe = null;

const $ = (id) => document.getElementById(id);

// Bouton d'exportation PDF
function createPrintButton() {
  if (document.getElementById("printPDF")) return;

  const button = document.createElement("button");
  button.id = "printPDF";
  button.textContent = "Exporter le classement en PDF";
  button.type = "button";

  button.style.padding = "12px 18px";
  button.style.margin = "12px 5px";
  button.style.border = "none";
  button.style.borderRadius = "8px";
  button.style.background = "#16a34a";
  button.style.color = "white";
  button.style.fontWeight = "bold";

  $("ranking").parentElement.insertBefore(button, $("ranking"));

  button.addEventListener("click", () => {
    if (results.length === 0) {
      alert("Aucun résultat à exporter.");
      return;
    }
    window.print();
  });
}

// Bouton d'effacement complet
function createClearButton() {
  if (document.getElementById("clearTable")) return;

  const button = document.createElement("button");
  button.id = "clearTable";
  button.textContent = "Effacer le tableau";
  button.type = "button";

  button.style.padding = "12px 18px";
  button.style.margin = "12px 5px";
  button.style.border = "none";
  button.style.borderRadius = "8px";
  button.style.background = "#dc2626";
  button.style.color = "white";
  button.style.fontWeight = "bold";

  $("ranking").parentElement.insertBefore(button, $("ranking"));

  button.addEventListener("click", () => {
    if (results.length === 0) {
      alert("Le tableau est déjà vide.");
      return;
    }

    if (!confirm("Effacer tous les résultats et recommencer ?")) {
      return;
    }

    results = [];
    selectedTimeframe = null;

    $("ranking").innerHTML = "";
    $("resultContent").innerHTML = "";

    $("result").classList.add("hidden");
    $("error").classList.add("hidden");

    $("opening").value = "";
    $("closing").value = "";

    $("pair").selectedIndex = 0;
    $("timeframe").selectedIndex = 0;

    alert("Tableau effacé. Nouvelle comparaison possible.");
  });
}

// Styles PDF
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
      #clearTable, #error {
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

// Calcul d'une paire
$("calculate").addEventListener("click", () => {
  $("error").classList.add("hidden");

  try {
    const pair = $("pair").value;
    const opening = $("opening").value;
    const closing = $("closing").value;
    const timeframe = $("timeframe").value;

    // Bloquer les TF différents
    if (
      selectedTimeframe !== null &&
      timeframe !== selectedTimeframe
    ) {
      throw new Error(
        `Comparaison refusée : le tableau utilise le TF ${selectedTimeframe}. Efface le tableau pour utiliser ${timeframe}.`
      );
    }

    const result = calculatePair(
      pair,
      opening,
      closing,
      timeframe
    );

    // Premier TF enregistré
    if (selectedTimeframe === null) {
      selectedTimeframe = timeframe;
    }

    results.push(result);

    displayResult(result);
    displayRanking();

  } catch (error) {
    $("error").textContent = error.message;
    $("error").classList.remove("hidden");
  }
});

// Nom de la tendance
function getTrendName(r) {
  if (Array.isArray(r.classification)) {
    return r.classification.join(" / ");
  }

  return r.classification || "Non déterminée";
}

// Résultat individuel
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
    <p><strong>Proximité FL :</strong>
      ${Number(r.proximityFL).toFixed(2)} %
    </p>
    <p><strong>Proximité VL :</strong>
      ${Number(r.proximityVL).toFixed(2)} %
    </p>
    <p><strong>Score global :</strong>
      ${Number(r.proximity).toFixed(2)} %
    </p>
  `;
}

// Classement général
function displayRanking() {
  const sorted = sortResults(results);

  $("ranking").innerHTML = `
    <h3>BBH FX - Classement (${selectedTimeframe})</h3>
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
          <th>Proximité FL (%)</th>
          <th>Proximité VL (%)</th>
          <th>Score global (%)</th>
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
            <td>${Number(r.proximityFL).toFixed(2)}</td>
            <td>${Number(r.proximityVL).toFixed(2)}</td>
            <td>${Number(r.proximity).toFixed(2)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// Initialisation
createPrintButton();
createClearButton();
addPrintStyles();
