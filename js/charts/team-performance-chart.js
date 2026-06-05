/**
 * team-performance-chart.js
 * ---------------------------------------------------------------------------
 * Gráfico 4: valor total estimado del equipo y rendimiento.
 *
 * Cada punto representa un club.
 * El valor total se calcula sumando el valor de mercado disponible de sus
 * jugadoras. Por tanto, debe leerse como una aproximación.
 * ---------------------------------------------------------------------------
 */

import {
  PALETTE,
  baseLayout,
  plotConfig,
  uniqueSorted,
  formatEuro
} from "../utils.js";


/**
 * Dibuja el gráfico de valor del equipo y rendimiento.
 *
 * @param {Array} teamPerformanceData - Tabla data/tables/team_performance.csv
 */
export function drawTeamPerformanceChart(teamPerformanceData) {
  const league = document.getElementById("teamLeague").value;
  const lens = document.getElementById("teamLens").value;
  const scale = document.getElementById("teamScale").value;

  const rows = teamPerformanceData.filter((row) => {
    const leagueMatches = league === "ALL" || row.league_bio === league;
    const hasPerformance = lens === "position"
      ? row.final_position !== null
      : row.points_per_game !== null;

    return leagueMatches && hasPerformance;
  });

  const leagues = uniqueSorted(rows.map((row) => row.league_bio));

  const traces = leagues.map((leagueName, index) => {
    const subset = rows
      .filter((row) => row.league_bio === leagueName)
      .sort((a, b) => {
        return lens === "position"
          ? a.final_position - b.final_position
          : a.points_per_game - b.points_per_game;
      });

    return {
      type: "scatter",
      mode: "lines+markers",
      name: leagueName,
      x: subset.map((row) => {
        return lens === "position"
          ? row.final_position
          : row.points_per_game;
      }),
      y: subset.map((row) => row.total_value),
      text: subset.map((row) => (
        `${row.current_club}<br>` +
        `${row.league_bio}<br>` +
        `Valor total estimado: ${formatEuro(row.total_value)}<br>` +
        `Jugadoras con valor: ${row.players_with_value}<br>` +
        `Clasificación: ${row.final_position ?? "Sin dato"}<br>` +
        `Puntos por partido: ${
          row.points_per_game
            ? Number(row.points_per_game).toFixed(2)
            : "Sin dato"
        }`
      )),
      hoverinfo: "text",
      line: {
        color: PALETTE[index % PALETTE.length],
        width: 2
      },
      marker: {
        size: 10,
        opacity: 0.82,
        color: PALETTE[index % PALETTE.length],
        line: {
          color: "white",
          width: 1
        }
      }
    };
  });

  const layout = {
    ...baseLayout,
    margin: {
      l: 90,
      r: 24,
      t: 42,
      b: 96
    },
    title: {
      text: lens === "position"
        ? "Valor total estimado vs clasificación"
        : "Valor total estimado vs puntos por partido",
      x: 0,
      font: {
        size: 18
      }
    },
    xaxis: {
      title: lens === "position"
        ? "Clasificación final del club (1 = mejor)"
        : "Puntos por partido",
      autorange: lens === "position" ? "reversed" : true,
      gridcolor: "rgba(0,0,0,.06)"
    },
    yaxis: {
      title: "Valor total estimado del equipo",
      type: scale === "log" ? "log" : "linear",
      tickprefix: "€",
      gridcolor: "rgba(0,0,0,.06)"
    },
    legend: {
      orientation: "h",
      y: -0.25,
      x: 0
    }
  };

  Plotly.newPlot("teamChart", traces, layout, plotConfig);
}
