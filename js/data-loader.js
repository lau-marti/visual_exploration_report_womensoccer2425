/**
 * data-loader.js
 * ---------------------------------------------------------------------------
 * Carga todos los CSV procesados que se usan en la visualización.
 *
 * Los CSV se generan previamente con:
 * 
 *     python scripts/01_generate_data.py
 *
 * Este archivo devuelve un único objeto DATA con todas las tablas.
 * ---------------------------------------------------------------------------
 */


/**
 * Carga los CSV del proyecto.
 *
 * d3.autoType convierte automáticamente números y fechas cuando es posible.
 */
export async function loadData() {
  const [
    kpis,
    leagueValue,
    playerProfile,
    coverage,
    teamPerformance,
    topPlayers
  ] = await Promise.all([
    d3.csv("data/tables/kpis.csv", d3.autoType),
    d3.csv("data/tables/league_value.csv", d3.autoType),
    d3.csv("data/tables/player_profile.csv", d3.autoType),
    d3.csv("data/tables/coverage.csv", d3.autoType),
    d3.csv("data/tables/team_performance.csv", d3.autoType),
    d3.csv("data/tables/top_players.csv", d3.autoType)
  ]);

  return {
    kpis,
    leagueValue,
    playerProfile,
    coverage,
    teamPerformance,
    topPlayers
  };
}
