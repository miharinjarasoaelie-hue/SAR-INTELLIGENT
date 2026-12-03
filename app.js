
import { calculatePair, sortResults } from "./calculator.js";

const results = [];

const $ = (id) => document.getElementById(id);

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

function displayResult(r) {
  $("result").classList.remove("hidden");

  $("resultContent").innerHTML = `
    <p><b>Paire :</b> ${r.pair}</p>
    <p><b>Timeframe :</b> ${r.timeframe}</p>
    <p><b>VT :</b> ${r.VT.toFixed(5)}</p>
    <p><b>F :</b> ${r.F.toFixed(2)} %</p>
    <p><b>VL :</b> ${r.VL.toFixed(2)}</p>
    <hr>
    <p class="classification">
      ${r.classification.join(" / ")}
    </p>
    <p><b>VL de référence :</b>
      ${r.referenceVL.toLocaleString("fr-FR")}
    </p>
    <p><b>Écart :</b>
      ${r.difference.toLocaleString("fr-FR")}
    </p>
    <p><b>Proximité :</b>
      ${r.proximity.toFixed(2)} %
    </p>
  `;
}

function displayRanking() {
  const sorted = sortResults(results);

  $("ranking").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Paire</th>
          <th>TF</th>
          <th>VT</th>
          <th>F</th>
          <th>VL</th>
        </tr>
      </thead>
      <tbody>
        ${sorted.map(r => `
          <tr>
            <td>${r.pair}</td>
            <td>${r.timeframe}</td>
            <td>${r.VT.toFixed(5)}</td>
            <td>${r.F.toFixed(2)}%</td>
            <td>${r.VL.toFixed(2)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}
