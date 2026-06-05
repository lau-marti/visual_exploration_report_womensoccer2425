/**
 * profile-chart.js
 * ---------------------------------------------------------------------------
 * Gráfico 2: perfil de jugadoras según valor de mercado.
 *
 * El gráfico cambia según la lente elegida:
 * - posición,
 * - edad,
 * - altura,
 * - pie dominante.
 * ---------------------------------------------------------------------------
 */

import {
  COLORS,
  baseLayout,
  plotConfig,
  uniqueSorted,
  formatEuro
} from "../utils.js";


/**
 * Dibuja el gráfico de perfil individual.
 *
 * @param {Array} playerProfileData - Tabla data/tables/player_profile.csv
 */
export function drawProfileChart(playerProfileData) {
  const league = document.getElementById("profileLeague").value;
  const lens = document.getElementById("profileLens").value;
  const scale = document.getElementById("profileScale").value;

  const rows = playerProfileData.filter((row) => {
    return league === "ALL" || row.league_bio === league;
  });

  const layout = {
    ...baseLayout,
    yaxis: {
      title: "Valor de mercado",
      type: scale === "log" ? "log" : "linear",
      tickprefix: "€",
      gridcolor: "rgba(0,0,0,.06)"
    }
  };

  let traces = [];

  // -------------------------------------------------------------------------
  // Lente 1: posición en el campo
  // -------------------------------------------------------------------------
  if (lens === "position") {
    const positions = uniqueSorted(rows.map((row) => row.position_class));

    traces = positions.map((position) => ({
      type: "box",
      name: position,
      y: rows
        .filter((row) => row.position_class === position)
        .map((row) => row.market_value),
      boxpoints: "outliers"
    }));

    layout.xaxis = {
      title: "Posición en el campo"
    };

    layout.title = {
      text: "Valor por posición",
      x: 0,
      font: {
        size: 18
      }
    };
  }

  // -------------------------------------------------------------------------
  // Lente 2: pie dominante
  // -------------------------------------------------------------------------
  else if (lens === "foot") {
    const footGroups = ["Derecha", "Izquierda", "Ambas", "Sin dato"];

    traces = footGroups.map((foot) => ({
      type: "box",
      name: foot,
      y: rows
        .filter((row) => row.foot_group === foot)
        .map((row) => row.market_value),
      boxpoints: "outliers"
    }));

    layout.xaxis = {
      title: "Pie dominante"
    };

    layout.title = {
      text: "Valor por pie dominante",
      x: 0,
      font: {
        size: 18
      }
    };
  }

  // -------------------------------------------------------------------------
  // Lente 3 y 4: edad o altura
  // -------------------------------------------------------------------------
  else {
    const field = lens === "age" ? "age" : "height";
    const label = lens === "age" ? "Edad" : "Altura";

    const subset = rows.filter((row) => {
      return row[field] !== null && row[field] !== undefined;
    });

    traces = [{
      type: "scatter",
      mode: "markers",
      x: subset.map((row) => row[field]),
      y: subset.map((row) => row.market_value),
      text: subset.map((row) => (
        `${row.player_name}<br>` +
        `${row.position_class}<br>` +
        `${row.current_club}<br>` +
        `${row.league_bio}<br>` +
        `${formatEuro(row.market_value)}`
      )),
      hoverinfo: "text",
      marker: {
        size: 8,
        opacity: 0.68,
        color: COLORS.green600
      }
    }];

    layout.xaxis = {
      title: label + (lens === "height" ? " (cm)" : ""),
      gridcolor: "rgba(0,0,0,.06)"
    };

    layout.title = {
      text: `Valor de mercado según ${label.toLowerCase()}`,
      x: 0,
      font: {
        size: 18
      }
    };
  }

  Plotly.newPlot("profileChart", traces, layout, plotConfig);
}
