/**
 * coverage-chart.js
 * ---------------------------------------------------------------------------
 * Gráfico 3: cobertura del valor de mercado.
 *
 * La cobertura mide qué porcentaje de jugadoras tiene valor de mercado
 * disponible dentro de una liga o perfil.
 * ---------------------------------------------------------------------------
 */

import {
  COLORS,
  baseLayout,
  plotConfig
} from "../utils.js";


/**
 * Dibuja el gráfico de cobertura.
 *
 * @param {Array} coverageData - Tabla data/tables/coverage.csv
 */
export function drawCoverageChart(coverageData) {
  const dimension = document.getElementById("coverageLens").value;
  const mode = document.getElementById("coverageMode").value;

  const rows = coverageData
    .filter((row) => row.dimension === dimension)
    .sort((a, b) => {
      return mode === "low"
        ? a.coverage_pct - b.coverage_pct
        : b.coverage_pct - a.coverage_pct;
    })
    .slice(0, dimension === "league_bio" ? 30 : 10)
    .reverse();

  const trace = {
    type: "bar",
    orientation: "h",
    x: rows.map((row) => row.coverage_pct),
    y: rows.map((row) => row.category),
    text: rows.map((row) => `${Number(row.coverage_pct).toFixed(1)}%`),
    textposition: "auto",
    hovertext: rows.map((row) => (
      `${row.category}<br>` +
      `Cobertura: ${Number(row.coverage_pct).toFixed(1)}%<br>` +
      `Jugadoras con valor: ${row.players_with_value}<br>` +
      `Total: ${row.total_players}`
    )),
    hoverinfo: "text",
    marker: {
      color: mode === "low" ? COLORS.coral : COLORS.green500
    }
  };

  const layout = {
    ...baseLayout,
    height: Math.max(760, rows.length * 36 + 170),
    title: {
      text: mode === "low"
        ? "Menor cobertura de valor"
        : "Mayor cobertura de valor",
      x: 0,
      font: {
        size: 18
      }
    },
    xaxis: {
      title: "% con valor de mercado",
      range: [0, 100],
      ticksuffix: "%",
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

  Plotly.newPlot("coverageChart", [trace], layout, plotConfig);
}
