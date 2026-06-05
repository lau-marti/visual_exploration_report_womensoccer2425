/**
 * utils.js
 * ---------------------------------------------------------------------------
 * Funciones auxiliares reutilizadas por todos los gráficos.
 * 
 * Este archivo NO dibuja gráficos.
 * Solo contiene pequeñas funciones para:
 * - formatear números y euros,
 * - agrupar datos,
 * - crear opciones de los filtros,
 * - definir estilos base de Plotly.
 * ---------------------------------------------------------------------------
 */


/**
 * Paleta principal del proyecto.
 * Se mantiene aquí para que todos los gráficos usen colores coherentes.
 */
export const COLORS = {
  green900: "#10281f",
  green800: "#18382c",
  green600: "#2d6a4f",
  green500: "#40916c",
  gold: "#e9c46a",
  coral: "#e76f51",
  ink: "#16211d",
  muted: "#66736d"
};


/**
 * Paleta secundaria para gráficos con varias ligas.
 * Se usa especialmente en el gráfico de rendimiento.
 */
export const PALETTE = [
  "#2d6a4f",
  "#e9c46a",
  "#e76f51",
  "#40916c",
  "#457b9d",
  "#6b48a3",
  "#b39a2e",
  "#3c7d89",
  "#a24f3d",
  "#7c5275"
];


/**
 * Configuración global de Plotly.
 * displayModeBar: false oculta la barra flotante de herramientas.
 */
export const plotConfig = {
  responsive: true,
  displayModeBar: false
};


/**
 * Layout base para todos los gráficos.
 * Cada gráfico puede extender o modificar este layout.
 */
export const baseLayout = {
  paper_bgcolor: "rgba(0,0,0,0)",
  plot_bgcolor: "rgba(0,0,0,0)",
  font: {
    family: "Inter, sans-serif",
    color: "#425047"
  },
  margin: {
    l: 170,
    r: 24,
    t: 42,
    b: 68
  },
  hoverlabel: {
    bgcolor: "white",
    bordercolor: "rgba(22,33,29,.12)",
    font: {
      color: "#16211d"
    }
  }
};


/**
 * Formatea números normales con separador español.
 * Ejemplo: 10299 -> 10.299
 */
export function formatNumber(value) {
  return Number(value || 0).toLocaleString("es-ES");
}


/**
 * Formatea valores monetarios en euros.
 * Ejemplo: 750000 -> €750.000
 */
export function formatEuro(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "Sin dato";
  }

  return "€" + number.toLocaleString("es-ES", {
    maximumFractionDigits: 0
  });
}


/**
 * Comprueba si un valor existe y es numérico.
 */
export function isValidNumber(value) {
  return value !== null && value !== undefined && Number.isFinite(Number(value));
}


/**
 * Devuelve valores únicos y ordenados.
 * Se usa para llenar selects de ligas, posiciones, etc.
 */
export function uniqueSorted(values) {
  return [...new Set(values)]
    .filter(Boolean)
    .filter((value) => value !== "Sin dato")
    .sort((a, b) => String(a).localeCompare(String(b)));
}


/**
 * Crea las opciones de un selector HTML.
 */
export function fillSelect(selectId, values, allLabel = "Todas") {
  const select = document.getElementById(selectId);

  select.innerHTML = "";

  const firstOption = document.createElement("option");
  firstOption.value = "ALL";
  firstOption.textContent = allLabel;
  select.appendChild(firstOption);

  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}
