/**
 * main.js
 * ---------------------------------------------------------------------------
 * Archivo general del proyecto.
 *
 * Responsabilidades:
 * - cargar los CSV procesados,
 * - inicializar KPIs,
 * - crear los filtros,
 * - conectar eventos,
 * - llamar a cada gráfico cuando toca.
 *
 * Los gráficos NO se definen aquí. Cada gráfico tiene su propio archivo dentro
 * de js/charts/.
 * ---------------------------------------------------------------------------
 */

import { loadData } from "./data-loader.js";

import {
  fillSelect,
  formatEuro,
  formatNumber,
  uniqueSorted
} from "./utils.js";

import { drawLeagueValueChart } from "./charts/league-value-chart.js";
import { drawProfileChart } from "./charts/profile-chart.js";
import { drawCoverageChart } from "./charts/coverage-chart.js";
import { drawTeamPerformanceChart } from "./charts/team-performance-chart.js";
import { drawTopPlayersCards } from "./charts/top-players-cards.js";


/**
 * Objeto global interno donde guardamos todas las tablas cargadas.
 */
let DATA = null;


/**
 * Rellena los KPIs de la portada.
 */
function initKpis() {
  const kpiMap = Object.fromEntries(
    DATA.kpis.map((row) => [row.metric, row])
  );

  document.getElementById("kpi-total-players").textContent =
    formatNumber(kpiMap.total_players.value);

  document.getElementById("kpi-total-leagues").textContent =
    formatNumber(kpiMap.total_leagues.value);

  document.getElementById("kpi-coverage").textContent =
    `${kpiMap.coverage_pct.value}%`;

  document.getElementById("kpi-top-value").textContent =
    formatEuro(kpiMap.top_player_value.value);

  document.getElementById("kpi-top-player").textContent =
    `máximo valor individual: ${kpiMap.top_player_value.label}`;
}


/**
 * Crea las opciones de todos los filtros de la página.
 */
function initFilters() {
  fillSelect(
    "leagueValuePosition",
    uniqueSorted(DATA.leagueValue.map((row) => row.position_class)),
    "Todas"
  );

  fillSelect(
    "profileLeague",
    uniqueSorted(DATA.playerProfile.map((row) => row.league_bio)),
    "Todas"
  );

  fillSelect(
    "teamLeague",
    uniqueSorted(DATA.teamPerformance.map((row) => row.league_bio)),
    "Todas"
  );

  fillSelect(
    "topLeague",
    uniqueSorted(DATA.topPlayers.map((row) => row.league_bio)),
    "Todas"
  );

  fillSelect(
    "topPosition",
    uniqueSorted(DATA.topPlayers.map((row) => row.position_class)),
    "Todas"
  );
}


/**
 * Dibuja todos los gráficos por primera vez.
 */
function drawAllCharts() {
  drawLeagueValueChart(DATA.leagueValue);
  drawProfileChart(DATA.playerProfile);
  drawCoverageChart(DATA.coverage);
  drawTeamPerformanceChart(DATA.teamPerformance);
  drawTopPlayersCards(DATA.topPlayers);
}


/**
 * Conecta cada filtro con el gráfico que debe actualizar.
 */
function bindEvents() {
  // Gráfico 1: valor por liga.
  document
    .getElementById("leagueValuePosition")
    .addEventListener("change", () => drawLeagueValueChart(DATA.leagueValue));

  document
    .getElementById("leagueValueMetric")
    .addEventListener("change", () => drawLeagueValueChart(DATA.leagueValue));

  // Gráfico 2: perfil de jugadoras.
  document
    .getElementById("profileLeague")
    .addEventListener("change", () => drawProfileChart(DATA.playerProfile));

  document
    .getElementById("profileLens")
    .addEventListener("change", () => drawProfileChart(DATA.playerProfile));

  document
    .getElementById("profileScale")
    .addEventListener("change", () => drawProfileChart(DATA.playerProfile));

  // Gráfico 3: cobertura.
  document
    .getElementById("coverageLens")
    .addEventListener("change", () => drawCoverageChart(DATA.coverage));

  document
    .getElementById("coverageMode")
    .addEventListener("change", () => drawCoverageChart(DATA.coverage));

  // Gráfico 4: rendimiento de equipos.
  document
    .getElementById("teamLeague")
    .addEventListener("change", () => drawTeamPerformanceChart(DATA.teamPerformance));

  document
    .getElementById("teamLens")
    .addEventListener("change", () => drawTeamPerformanceChart(DATA.teamPerformance));

  document
    .getElementById("teamScale")
    .addEventListener("change", () => drawTeamPerformanceChart(DATA.teamPerformance));

  // Bloque 5: top jugadoras.
  document
    .getElementById("topLeague")
    .addEventListener("change", () => drawTopPlayersCards(DATA.topPlayers));

  document
    .getElementById("topPosition")
    .addEventListener("change", () => drawTopPlayersCards(DATA.topPlayers));
}


/**
 * Función principal.
 * Se ejecuta cuando el DOM está listo.
 */
async function init() {
  DATA = await loadData();

  initKpis();
  initFilters();
  bindEvents();
  drawAllCharts();
}

document.addEventListener("DOMContentLoaded", init);
