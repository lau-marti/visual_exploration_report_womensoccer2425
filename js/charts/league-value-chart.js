/**
 * league-value-chart.js
 * ---------------------------------------------------------------------------
 * Gráfico 1: valor de mercado por liga.
 *
 * Permite comparar ligas según:
 * - valor total acumulado,
 * - valor mediano,
 * - posición de la jugadora.
 * ---------------------------------------------------------------------------
 */

import {
  COLORS,
  baseLayout,
  plotConfig,
  formatEuro
} from "../utils.js";


/**
 * Dibuja el gráfico de valor por liga.
 *
 * @param {Array} leagueValueData - Tabla data/tables/league_value.csv
 */
export function drawLeagueValueChart(leagueValueData) {
  const position = document.getElementById("leagueValuePosition").value;
  const metric = document.getElementById("leagueValueMetric").value;

  // En el CSV, la categoría "Todas" representa el total sin filtrar por posición.
  const positionFilter = position === "ALL" ? "Todas" : position;

  // El usuario puede escoger entre valor total o mediano.
  const metricField = metric === "total" ? "total_value" : "median_value";

  const rows = leagueValueData
    .filter((row) => row.position_class === positionFilter)
    .filter((row) => row.players_with_value >= 3)
    .sort((a, b) => b[metricField] - a[metricField])
    .slice(0, 30)
    .reverse();

  const trace = {
    type: "bar",
    orientation: "h",
    x: rows.map((row) => row[metricField]),
    y: rows.map((row) => row.league_bio),
    text: rows.map((row) => formatEuro(row[metricField])),
    textposition: "auto",
    hovertext: rows.map((row) => (
      `${row.league_bio}<br>` +
      `Jugadoras con valor: ${row.players_with_value}<br>` +
      `Valor total: ${formatEuro(row.total_value)}<br>` +
      `Valor mediano: ${formatEuro(row.median_value)}`
    )),
    hoverinfo: "text",
    marker: {
      color: COLORS.green600
    }
  };

  const layout = {
    ...baseLayout,
    height: Math.max(760, rows.length * 36 + 170),
    title: {
      text: metric === "total"
        ? "Ligas por valor total"
        : "Ligas por valor mediano",
      x: 0,
      font: {
        size: 18
      }
    },
    xaxis: {
      title: metric === "total" ? "Valor total" : "Valor mediano",
      tickprefix: "€",
      gridcolor: "rgba(0,0,0,.06)"
    },
    yaxis: {
      title: "",
      automargin: true,
      tickfont: {
        size: 12
      }
    }
  };

  Plotly.newPlot("leagueValueChart", [trace], layout, plotConfig);
}
