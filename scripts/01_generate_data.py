#!/usr/bin/env python3
"""
Genera los CSV procesados necesarios para los gráficos.

Entrada:
    data/processed/dataset_merged.csv

Salidas:
    data/tables/
        kpis.csv
        league_value.csv
        player_profile.csv
        coverage.csv
        team_performance.csv
        top_players.csv

Uso:
    python scripts/generate_data.py
"""

from pathlib import Path
import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
PROCESSED_PATH = ROOT / "data" / "processed" / "dataset_merged.csv"
OUT_DIR = ROOT / "data" / "tables"


def clean_text(series):
    return (
        series.fillna("Sin dato")
        .astype(str)
        .replace({
            "nan": "Sin dato",
            "None": "Sin dato",
            "Unknown": "Sin dato",
            "": "Sin dato",
        })
    )


def age_group(age):
    if pd.isna(age):
        return "Sin edad"
    if age < 21:
        return "Menores de 21"
    if age <= 25:
        return "21-25"
    if age <= 30:
        return "26-30"
    return "31+"


def foot_group(value):
    value = str(value).strip().lower()
    if value in {"right", "derecha", "r"}:
        return "Derecha"
    if value in {"left", "izquierda", "l"}:
        return "Izquierda"
    if value in {"both", "ambidextrous", "ambos", "ambas"}:
        return "Ambas"
    return "Sin dato"


def clean_data():
    df = pd.read_csv(PROCESSED_PATH)

    text_cols = [
        "player_name",
        "position_class",
        "league_bio",
        "current_club",
        "foot",
        "country",
    ]

    num_cols = [
        "age",
        "market_value",
        "height",
        "position",
        "points",
        "games_played",
    ]

    for col in text_cols:
        if col not in df.columns:
            df[col] = "Sin dato"
        df[col] = clean_text(df[col])

    for col in num_cols:
        if col not in df.columns:
            df[col] = pd.NA
        df[col] = pd.to_numeric(df[col], errors="coerce")

    df["ppg"] = df["points"] / df["games_played"]
    df.loc[~df["ppg"].replace([float("inf"), -float("inf")], pd.NA).notna(), "ppg"] = pd.NA

    df["age_group"] = df["age"].apply(age_group)
    df["foot_group"] = df["foot"].apply(foot_group)

    return df


def generate_kpis(df):
    valued = df.dropna(subset=["market_value"]).copy()
    top = valued.sort_values("market_value", ascending=False).head(1)

    kpis = pd.DataFrame([
        {"metric": "total_players", "value": len(df), "label": "jugadoras analizadas"},
        {"metric": "total_leagues", "value": df["league_bio"].nunique(), "label": "ligas analizadas"},
        {"metric": "coverage_pct", "value": round(df["market_value"].notna().mean() * 100, 1), "label": "con valor de mercado"},
        {"metric": "top_player_value", "value": float(top["market_value"].iloc[0]) if len(top) else 0, "label": str(top["player_name"].iloc[0]) if len(top) else "Sin dato"},
    ])

    kpis.to_csv(OUT_DIR / "kpis.csv", index=False)


def generate_league_value(df):
    valued = df.dropna(subset=["market_value"]).copy()

    result = (
        valued
        .groupby(["league_bio", "position_class"], dropna=False)
        .agg(
            players_with_value=("player_name", "count"),
            total_value=("market_value", "sum"),
            median_value=("market_value", "median"),
        )
        .reset_index()
    )

    # Añadimos también total por todas las posiciones.
    total = (
        valued
        .groupby(["league_bio"], dropna=False)
        .agg(
            players_with_value=("player_name", "count"),
            total_value=("market_value", "sum"),
            median_value=("market_value", "median"),
        )
        .reset_index()
    )
    total["position_class"] = "Todas"

    pd.concat([result, total], ignore_index=True).to_csv(OUT_DIR / "league_value.csv", index=False)


def generate_player_profile(df):
    fields = [
        "player_name",
        "league_bio",
        "current_club",
        "position_class",
        "age",
        "height",
        "foot_group",
        "market_value",
    ]

    df.loc[df["market_value"].notna(), fields].to_csv(OUT_DIR / "player_profile.csv", index=False)


def generate_coverage(df):
    rows = []

    for dimension in ["league_bio", "position_class", "age_group", "foot_group"]:
        grouped = df.groupby(dimension, dropna=False)

        for key, items in grouped:
            total = len(items)
            with_value = items["market_value"].notna().sum()

            if total >= 20 and key != "Sin dato":
                rows.append({
                    "dimension": dimension,
                    "category": key,
                    "total_players": total,
                    "players_with_value": with_value,
                    "coverage_pct": round(with_value / total * 100, 2),
                })

    pd.DataFrame(rows).to_csv(OUT_DIR / "coverage.csv", index=False)


def generate_team_performance(df):
    valued = df.dropna(subset=["market_value"]).copy()

    result = (
        valued
        .groupby(["league_bio", "current_club"], dropna=False)
        .agg(
            total_value=("market_value", "sum"),
            players_with_value=("player_name", "count"),
            final_position=("position", "median"),
            points_per_game=("ppg", "median"),
        )
        .reset_index()
    )

    result = result[
        result["final_position"].notna() | result["points_per_game"].notna()
    ]

    result.to_csv(OUT_DIR / "team_performance.csv", index=False)


def generate_top_players(df):
    fields = [
        "player_name",
        "league_bio",
        "current_club",
        "position_class",
        "market_value",
    ]

    df.loc[df["market_value"].notna(), fields].to_csv(OUT_DIR / "top_players.csv", index=False)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    df = clean_data()

    generate_kpis(df)
    generate_league_value(df)
    generate_player_profile(df)
    generate_coverage(df)
    generate_team_performance(df)
    generate_top_players(df)

    print("CSV procesados generados en data/tables/")


if __name__ == "__main__":
    main()
