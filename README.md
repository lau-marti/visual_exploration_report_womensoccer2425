# Informe visual exploratorio · Fútbol femenino 2024/2025

Proyecto interactivo de visualización de datos sobre el valor de mercado en el fútbol femenino durante la temporada 2024/2025.

El objetivo del proyecto es explorar cómo se distribuye el valor de mercado según la liga, el perfil de las jugadoras, la cobertura de datos y el rendimiento de los equipos. La visualización está planteada como un informe visual exploratorio guiado por preguntas, no como un dashboard genérico.

## Vista general

El informe permite responder preguntas como:

- ¿Qué ligas concentran más valor de mercado?
- ¿Qué perfiles de jugadoras aparecen más valorados?
- ¿Dónde faltan datos de valor de mercado?
- ¿Existe relación entre el valor estimado de un equipo y su rendimiento deportivo?
- ¿Quiénes son las jugadoras más valoradas del dataset?

## Estructura del proyecto

```text
PRACTICA/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── data-loader.js
│   ├── utils.js
│   └── charts/
│       ├── coverage-chart.js
│       ├── league-value-chart.js
│       ├── profile-chart.js
│       ├── team-performance-chart.js
│       └── top-players-cards.js
├── data/
│   ├── raw/
│   │   ├── club_positions.csv
│   │   ├── dataset_merged.csv
│   │   └── soccerdonna_player_bio.csv
│   ├── processed/
│   │   ├── club_mapping_final.csv
│   │   ├── dataset_first_divisions.csv
│   │   ├── dataset_merged.csv
│   │   ├── dataset_preparado.csv
│   │   └── soccerdonna_interesting_variables.csv
│   ├── tables/
│   │   ├── coverage.csv
│   │   ├── kpis.csv
│   │   ├── league_value.csv
│   │   ├── player_profile.csv
│   │   ├── team_performance.csv
│   │   └── top_players.csv
│   ├── docs/
│   │   ├── clubs_unmatched.csv
│   │   ├── club_mapping_valid.csv
│   │   ├── coverage_by_league_matching.csv
│   │   ├── leagues_without_standings.csv
│   │   └── mapping_invalid_targets.csv
│   └── reviewed/
│       ├── clubs_bad_mached_by_fuzzy.csv
│       ├── clubs_fuzzy_reviewed.csv
│       └── leagues_reviewed.csv
├── notebooks/
│   ├── EDA_storytelling_futbol_femenino_detallado.ipynb
│   ├── Notebook_2_Filtrado_Primeras_Divisiones.ipynb
│   ├── Notebook_3_Mapping_Final_Clubes.ipynb
│   └── clubs_fuzzy_review.csv
└── scripts/
    ├── 00_merge_bio_standings.py
    └── 01_generate_data.py
```

## Cómo usar el proyecto en local

Para que la web cargue correctamente los archivos CSV, es recomendable abrir el proyecto con un servidor local.

Desde la raíz del proyecto, ejecuta:

```bash
python -m http.server 8000
```

Después abre en el navegador:

```text
http://localhost:8000
```

No se recomienda abrir `index.html` directamente con doble clic, ya que algunos navegadores bloquean la carga local de archivos CSV.

## Organización del código

El proyecto separa estructura, diseño, datos y lógica para facilitar su lectura y mantenimiento.

### `index.html`

Contiene la estructura principal de la página:

- portada,
- menú de navegación,
- secciones del informe,
- contenedores de los gráficos,
- conclusiones,
- footer con fuentes y autoría.

### `css/style.css`

Contiene todo el diseño visual del proyecto:

- colores,
- tipografías,
- layout,
- tarjetas,
- filtros,
- gráficos,
- conclusiones,
- footer,
- diseño responsive.

### `js/main.js`

Es el archivo principal de JavaScript. Coordina el funcionamiento general de la visualización:

- carga los datos,
- inicializa los KPIs,
- crea los filtros,
- conecta los eventos,
- llama a los gráficos.

### `js/data-loader.js`

Carga los CSV finales utilizados por la visualización desde la carpeta:

```text
data/tables/
```

### `js/utils.js`

Contiene funciones reutilizables:

- formateo de euros,
- formateo de números,
- creación de filtros,
- colores,
- configuración base de Plotly.

### `js/charts/`

Contiene un archivo por cada bloque visual:

- `league-value-chart.js`: gráfico de valor por liga.
- `profile-chart.js`: gráfico de perfil de jugadoras.
- `coverage-chart.js`: gráfico de cobertura de valor de mercado.
- `team-performance-chart.js`: gráfico de valor estimado del equipo y rendimiento.
- `top-players-cards.js`: tarjetas del top 10 de jugadoras.

## Flujo de datos

El proyecto sigue este flujo:

```text
data/raw/
   ↓
scripts/00_merge_bio_standings.py
   ↓
data/processed/
   ↓
scripts/01_generate_data.py
   ↓
data/tables/
   ↓
visualización web
```

### `data/raw/`

Contiene los datos originales o de partida:

- dataset principal de jugadoras,
- datos de clasificación de clubes,
- dataset combinado inicial.

### `data/processed/`

Contiene datasets intermedios ya limpiados, filtrados o combinados.

Aquí se encuentran archivos como:

- dataset filtrado a primeras divisiones,
- dataset preparado,
- dataset combinado final,
- variables seleccionadas de Soccerdonna,
- mapping final de clubes.

### `data/tables/`

Contiene las tablas finales que utiliza directamente la web para construir los gráficos:

- `kpis.csv`
- `league_value.csv`
- `player_profile.csv`
- `coverage.csv`
- `team_performance.csv`
- `top_players.csv`

Estas son las tablas que carga JavaScript para renderizar la visualización.

### `data/docs/`

Contiene archivos de apoyo y documentación del proceso de integración de datos, especialmente relacionados con el matching de clubes y ligas.

### `data/reviewed/`

Contiene archivos revisados manualmente durante el proceso de limpieza y validación, especialmente relacionados con el matching fuzzy de clubes y ligas.

## Scripts

### `scripts/00_merge_bio_standings.py`

Script utilizado para combinar la información de jugadoras con los datos de clasificación y rendimiento de equipos.

Este paso permite integrar variables individuales de las jugadoras con variables colectivas del club, como:

- clasificación final,
- puntos,
- partidos jugados.

### `scripts/01_generate_data.py`

Script que genera las tablas finales para la visualización.

Toma como entrada los datos procesados y genera los CSV finales en:

```text
data/tables/
```

Para regenerar las tablas finales, ejecuta:

```bash
python scripts/01_generate_data.py
```

## Notebooks

La carpeta `notebooks/` contiene el trabajo exploratorio y de preparación realizado durante el desarrollo del proyecto.

Incluye:

- análisis exploratorio inicial,
- filtrado de primeras divisiones,
- revisión y validación de mappings de clubes,
- archivos de apoyo para la revisión manual.

Estos notebooks documentan parte del proceso de análisis y preparación de datos previo a la visualización final.

## Datos utilizados

### Dataset principal

La base principal procede del dataset:

**Soccerdonna - Women's Football Player Database**  
Publicado en Kaggle por **Ekrem Bayar**.

https://www.kaggle.com/datasets/ekrembayar/soccerdonna-women-football-player-database

Este dataset contiene información sobre jugadoras, clubes, ligas, edad, altura, posición, pie dominante y valor de mercado.

### Dataset complementario

Además, se ha creado un dataset propio complementario con datos de rendimiento de equipos para algunas ligas:

- clasificación final,
- puntos,
- partidos jugados.

Estos datos se han recopilado manualmente a partir de páginas web oficiales de cada competición.

## Alcance del análisis

El proyecto se centra en la temporada **2024/2025** y en primeras divisiones femeninas incluidas en el dataset original.

Las variables individuales, como edad, altura, posición, pie dominante y valor de mercado, corresponden a las jugadoras.

Las variables de rendimiento, como clasificación final, puntos y partidos jugados, corresponden a los equipos.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Plotly.js
- D3.js
- Python
- Pandas
- Jupyter Notebook

## Autoría

Visualización, limpieza e integración de datos elaboradas por:

**Laura Martí Enseñat**

Proyecto académico desarrollado para la asignatura de Visualización de Datos.

## Licencia

El código de este proyecto se publica bajo licencia **MIT**.

Los datos originales mantienen las condiciones de uso establecidas por sus respectivas fuentes, incluyendo el dataset principal publicado en Kaggle.
