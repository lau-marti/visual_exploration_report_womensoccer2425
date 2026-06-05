/**
 * top-players-cards.js
 * ---------------------------------------------------------------------------
 * Bloque 5: tarjetas de jugadoras más valoradas.
 *
 * No es un gráfico de Plotly. Se generan tarjetas HTML dinámicamente.
 * ---------------------------------------------------------------------------
 */

import {
  formatEuro
} from "../utils.js";


/**
 * Dibuja las tarjetas del top 10 de jugadoras.
 *
 * @param {Array} topPlayersData - Tabla data/tables/top_players.csv
 */
export function drawTopPlayersCards(topPlayersData) {
  const league = document.getElementById("topLeague").value;
  const position = document.getElementById("topPosition").value;

  const rows = topPlayersData
    .filter((row) => {
      const leagueMatches = league === "ALL" || row.league_bio === league;
      const positionMatches = position === "ALL" || row.position_class === position;

      return leagueMatches && positionMatches;
    })
    .sort((a, b) => b.market_value - a.market_value)
    .slice(0, 10);

  const container = document.getElementById("topPlayersCards");

  container.innerHTML = rows.map((row, index) => `
    <article class="player-card">
      <div class="rank">${index + 1}</div>
      <div class="name">${row.player_name}</div>
      <div class="value">${formatEuro(row.market_value)}</div>
      <div class="meta">
        <strong>${row.position_class}</strong><br>
        ${row.current_club}<br>
        ${row.league_bio}
      </div>
    </article>
  `).join("");
}
