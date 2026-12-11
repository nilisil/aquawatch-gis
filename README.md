# AquaWatch GIS: Clean & Potable Water Access Map

# AquaWatch GIS — Konya Potable & Clean Utility Water Source Inventory

[![Live Demo](https://img.shields.io/badge/Live_Map-GitHub_Pages-0f5268?style=flat-square)](https://nilisil.github.io/aquawatch-gis/)
![Stack](https://img.shields.io/badge/GIS-Leaflet_%2B_MarkerCluster_%2B_Turf.js-15803d?style=flat-square)
![Database](https://img.shields.io/badge/Spatial_DB-PostgreSQL_%2F_PostGIS-0369a1?style=flat-square)

## Project Overview

**AquaWatch GIS** is an interactive, web-based spatial inventory and crowdsourced reporting platform piloted for **Konya, Türkiye**. Built with a calm, civic-grade GIS interface, it enables citizens to locate verified potable and clean utility water sources across 24 districts, compute nearest-source proximity, suggest new locations, and report maintenance issues—while giving municipal reviewers a moderation queue before public publication.

- **Live Web Map:** https://nilisil.github.io/aquawatch-gis/

---

## Key Capabilities

1. **Spatial Clustering & Multi-Layer Cartography**
   - Uses **CARTO Positron (no-labels + reference labels)** as a low-saturation default basemap so point symbols remain legible, with **OpenStreetMap** and **Esri World Imagery** available via the basemap switcher.
   - Integrates **Leaflet.markercluster** to group dense point distributions (such as Selçuklu, Meram, and Karatay) and prevent symbol overlap.
   - Uses shape- and color-encoded 24 px circular markers (`Potable`, `CleanUtility`, `Maintenance`, and dashed `Pending Approval`) for color-vision accessibility.

2. **Client-Side Spatial Analysis (`Turf.js`)**
   - **Nearest Potable Water:** Computes geodesic distance (`turf.nearestPoint` & `turf.distance`) from any clicked coordinate on the Konya map to the nearest active potable source.

3. **Role-Based Crowdsourcing Workflow**
   - **Citizen Mode:** Filter layers via a fixed-column legend, search the searchable directory (`su_kaynaklari.html`), suggest new water sources by clicking on the map, or report faults (`Maintenance`).
   - **Reviewer Mode (`Denetleyici`):** Inspect pending citizen submissions in a dedicated queue and approve or reject records before they appear publicly.

4. **Civic UI & Accessibility**
   - Built with CSS design tokens (`tokens.css`) and flat, border-separated panels (`style.css`) supporting **Light/Dark themes**, **TR/EN localization**, keyboard `:focus-visible` indicators, `prefers-reduced-motion`, and a responsive bottom sheet on mobile screens.

---

## Repository Structure

```text
aquawatch-gis/
├── index.html            # Main interactive Leaflet map & role-based control panel
├── su_kaynaklari.html    # Searchable and filterable public water inventory table
├── tokens.css            # Color, typography, spacing (8px grid), and theme design tokens
├── style.css             # Component styles, fixed legend grid, and mobile bottom sheet
├── app.js                # Konya dataset (70 points), MarkerCluster, Turf.js, and TR/EN i18n
└── README.md             # Project documentation
```

## Author
**Nil Işıl**
