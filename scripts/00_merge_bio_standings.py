import pandas as pd

bio = pd.read_csv(r"L:\Laura\UNIVERSITAT\MÀSTER EN CIENCIA DE DADES\VISUALITZACIÓ DE DADES\PRACTICA_mercado_fut_fem\data\processed\dataset_first_divisions.csv")
standings = pd.read_csv(r"L:\Laura\UNIVERSITAT\MÀSTER EN CIENCIA DE DADES\VISUALITZACIÓ DE DADES\PRACTICA_mercado_fut_fem\data\raw\club_positions.csv")
mapping = pd.read_csv(r"L:\Laura\UNIVERSITAT\MÀSTER EN CIENCIA DE DADES\VISUALITZACIÓ DE DADES\PRACTICA_mercado_fut_fem\data\processed\club_mapping_final.csv")

mapping = mapping[mapping["valid"] == True].copy()

# 1. Mapear club de bio al club de standings
bio = bio.merge(
    mapping[["bio_club_original", "matched_club_original"]],
    left_on="current_club",
    right_on="bio_club_original",
    how="left"
)

# 2. Unir con standings solo por club
df_final = bio.merge(
    standings,
    left_on="matched_club_original",
    right_on="club",
    how="left",
    suffixes=("_bio", "_standings")
)

columns = [
    "player_name",
    "age",
    "market_value",
    "position_class",
    "league_bio",
    "current_club",
    "foot",
    "height",
    "country",
    "position",
    "points",
    "games_played"
]

columns = [c for c in columns if c in df_final.columns]

df_interesting = df_final[columns].copy()

df_interesting.to_csv("dataset_merged.csv", index=False)

print("Archivo creado: dataset_merged.csv")
print(df_interesting.shape)