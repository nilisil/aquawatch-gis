<<<<<<< HEAD
# AquaWatch GIS: Konya Fountain Access Map
=======
# AquaWatch: Clean & Potable Water Access Map
>>>>>>> 093b309b75377623e6987fc897ca51845c2ab3c8

[![Live Demo](https://img.shields.io/badge/Live_Map-GitHub_Pages-0f5268?style=flat-square)](https://nilisil.github.io/aquawatch-gis/)
![Stack](https://img.shields.io/badge/GIS-Leaflet_%2B_MarkerCluster_%2B_Turf.js-15803d?style=flat-square)
![Database](https://img.shields.io/badge/Spatial_DB-PostgreSQL_%2F_PostGIS-0369a1?style=flat-square)

## Project Overview

**AquaWatch GIS** is a web-based Geographic Information System (Web GIS) application piloted for **Konya, Türkiye**. Built with a calm, civic-grade interface, it maps fountains from KOSKİ's public fountain inventory, supports client-side spatial proximity queries, and implements a role-based crowdsourcing and municipal approval workflow.

* **Live Web Map:** https://nilisil.github.io/aquawatch-gis/

## Key Features

1. **Multi-Layer Cartography & Spatial Clustering (`Leaflet` + `MarkerCluster`)**
   * Uses **CARTO Positron (`light_all`)** as a single-layer, low-saturation default basemap for high symbol legibility, with **OpenStreetMap** and **Esri World Imagery** available via the top-right layer switcher.
   * Integrates **Leaflet.markercluster** to group dense point distributions (such as Selçuklu, Meram, and Karatay) and prevent marker overlap.
   * Uses shape- and color-encoded markers (**Historic**, **Sweet Water**, **Street**, **Maintenance**, and dashed **Pending Approval**) for color-vision accessibility.

2. **Client-Side Spatial Analysis (`Turf.js`)**
   * **Find Nearest Fountain:** Computes geodesic distance (`turf.nearestPoint` and `turf.distance`) from any clicked coordinate on the Konya map to the nearest active fountain and renders the connecting route line.

3. **Role-Based Authentication & Approval Workflow (Citizen & Municipality)**
   * **Citizen Account:**
     * **Registration:** Requires **First Name**, **Last Name**, **11-digit Turkish ID Number (T.C. Kimlik No)** with checksum validation, **Email**, **Phone Number**, and **Password**.
     * **Sign In:** Requires only **Email** and **Password**. Authenticated citizens can click on the map to suggest new water sources or report faults/contamination on existing sources.
   * **Municipality Account (Authorized Staff Only):**
     * Public self-registration is disabled for Municipality accounts; only staff accounts provisioned by the system **Admin** can sign in using **Email** and **Password**.
     * Municipality users review pending citizen submissions in a dedicated queue to **Approve** or **Reject** records before public publication. Admin users can also create new Municipality staff accounts directly from the panel.

4. **Searchable Inventory & Accessibility**
   * `su_kaynaklari.html` provides a searchable and filterable directory of all approved fountains with district, category, operational status, and published fountain details.
   * Includes **Light/Dark theme support**, **TR/EN localization**, keyboard `:focus-visible` states, and a responsive bottom-sheet layout on mobile screens.

## KOSKİ Fountain Data

`koski_data.js` is generated from KOSKİ's [public fountain inventory](https://konyacesmeleri.koski.gov.tr/tatlisu-cesmelerimiz) endpoint by running `python fetch_koski.py` (requires `requests`). It contains the historic, sweet-water, and street fountain records with their published names, districts, and coordinates. Five maintenance statuses and their feed timestamps are illustrative AquaWatch demo overlays, not live KOSKİ work orders or official condition reports.

## Repository Structure

```text
aquawatch-gis/
├── index.html            # Interactive map, control panel, and Citizen/Municipality auth modal
├── su_kaynaklari.html    # Searchable and filterable public water source inventory table
├── tokens.css            # Color, typography, spacing (8px grid), and theme design tokens
├── style.css             # Component styles, auth modal, fixed legend grid, and bottom sheet
├── app.js                # KOSKİ dataset integration, authentication, MarkerCluster & Turf.js
├── fetch_koski.py        # Refreshes the local KOSKİ fountain dataset
├── koski_data.js         # Generated KOSKİ fountain data loaded by both pages
└── README.md             # Project documentation
```

## Demo Test Accounts

Use the following pre-configured accounts to test both roles on the live map:

| Role | Permissions | Email | Password |
| :--- | :--- | :--- | :--- |
| **Citizen** | Suggest New Water Source + Report Issues | `vatandas@ornek.com` | `123` |

## Author
**Nil Işıl**
