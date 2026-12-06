# Global Clean Water Access & Crowdsourced Monitoring System- AquaWatch GIS


---

## 1. Project Overview & Study Area
**AquaWatch GIS** is a scalable, global spatial decision-support and crowdsourced monitoring system designed to map public clean drinking water sources, evaluate spatial accessibility, and track infrastructure/water quality issues in real time. 

* **System Scope (Global):** The database architecture and spatial data model are designed to operate globally using standardized geographic coordinates (`EPSG:4326`) and administrative hierarchies (`Country -> City -> District`).
* **Pilot Implementation (Ankara, Türkiye):** For database realization, spatial querying, and initial engineering validation, **Ankara** is selected as the pilot study area across its central districts (e.g., Çankaya, Mamak, Altındağ, Yenimahalle, Keçiören).

---

## 2. Alignment with UN Sustainable Development Goals (UN SDGs)
This project directly contributes to the United Nations 2030 Agenda for Sustainable Development:

* **Primary Goal — SDG 6: Clean Water and Sanitation**
  * **Target 6.1:** *By 2030, achieve universal and equitable access to safe and affordable drinking water for all.* The system quantifies spatial coverage of public drinking water points and identifies underserved neighborhoods ("water deserts").
  * **Target 6.b:** *Support and strengthen the participation of local communities in improving water and sanitation management.* Citizens actively report outages, contamination, or physical damage via geolocated submissions.
* **Secondary Goal — SDG 11: Sustainable Cities and Communities**
  * **Target 11.5 & 11.b:** Enhances urban resilience during droughts, infrastructure failures, or natural disasters (such as earthquakes) by maintaining an up-to-date spatial inventory of emergency and public potable water points.

---

## 3. Geospatial Engineering Process & Problem Definition
### Problem Statement
Rapid urbanization, climate-induced water stress, and aging distribution networks create spatial disparities in access to free, safe public drinking water. Meanwhile, local authorities often lack real-time, street-level feedback regarding broken public fountains, low water pressure, or potential contamination.

### Geospatial Engineering Workflow
1. **Multi-Scale Spatial Hierarchy & Accessibility Analysis:** Intersecting public water source locations (`Point`) with administrative district boundaries (`Polygon`) and generating metric service-area buffers (e.g., 300 m and 500 m walking distance) to calculate served vs. underserved population ratios per district.
2. **Crowdsourced Incident Spatial Matching:** Associating citizen-submitted incident reports (`Point` geometries with timestamps and categories) with the nearest registered water infrastructure using spatial proximity queries (`ST_DWithin`) to detect failure clusters.
3. **Water Quality & Maintenance Lifecycle:** Linking periodic field inspections and water quality parameters (e.g., pH, turbidity, residual chlorine, operational status) to spatial assets to monitor service reliability over time.

---

## 4. Legal and Ethical Aspects
### Legal Considerations
* **Data Privacy & Protection (GDPR / KVKK):** Collecting geolocated citizen reports involves personal identifiers and precise user coordinates at submission time. The system enforces data minimization by collecting coordinates only upon explicit submission (no background tracking), encrypting user credentials, and anonymizing reporter identities in public map layers.
* **Potable Water Regulations:** Water quality thresholds and inspection statuses align with national and international drinking water standards (e.g., WHO Guidelines for Drinking-Water Quality and Türkiye's *İnsani Tüketim Amaçlı Sular Hakkında Yönetmelik*).
* **Open Data Licensing:** Administrative boundaries, road networks, and baseline water point inventories comply with open data licenses such as OpenStreetMap (`ODbL`) and municipal open data portals.

### Ethical Principles
* **Spatial Equity & Digital Divide Mitigation:** Relying solely on crowdsourced reports can bias maintenance toward digitally active, higher-income neighborhoods. Combining citizen reports with objective spatial buffer analysis ensures underserved and peripheral districts receive equitable infrastructure investment.
* **Public Health Safety & Misinformation Prevention:** Unverified citizen reports alleging "water contamination" are flagged as *Pending Verification* until validated by an authorized inspector—preventing public panic while still issuing timely precautionary advisories.

---

## 5. Mini-World Definition & Stakeholders
### Mini-World
> *"The mini-world encompasses global administrative districts (with boundary polygons and demographic attributes), public clean water sources (fountains, refill stations, emergency water distribution points), registered platform users (citizens and municipal inspectors), geolocated crowdsourced issue reports, and field maintenance/water quality inspection records."*

### Stakeholders (Actors)
1. **Citizen (General User):** Views nearby active clean water sources, checks operational/water quality statuses, and submits geolocated reports (outage, contamination, structural damage, or new source request).
2. **Municipal Inspector / Field Technician:** Reviews assigned citizen reports, conducts on-site water quality tests and physical maintenance, and updates water source statuses.
3. **Urban Planner / System Administrator:** Analyzes district-level water accessibility gaps, validates new water source additions, and manages system users and spatial datasets.

---

## 6. System Requirements
### Functional Requirements (FR)
* **FR1 (Spatial Asset Management):** The system shall store, categorize, and visualize public water sources globally within hierarchical administrative boundaries (`Country`, `City`, `District`).
* **FR2 (Crowdsourced Reporting):** Authenticated citizens shall be able to submit geolocated issue reports attached to existing water points or propose new water locations.
* **FR3 (Spatial Accessibility & Buffer Analysis):** The system shall compute walking-distance service buffers around active water sources and identify underserved areas within each district.
* **FR4 (Inspection & Status Management):** Authorized inspectors shall log water quality test results and transition water source states (`Active`, `Under Maintenance`, `Contaminated`, `Out of Service`).
* **FR5 (Spatial & Attribute Querying):** Users shall be able to locate the $k$-nearest active clean water sources from any given coordinate and filter assets by district, source type, or operational status.

### Non-Functional Requirements (NFR)
* **NFR1 (Coordinate Reference System & Precision):** Spatial geometries shall be stored in `EPSG:4326` (WGS 84) for global compatibility and transformed dynamically to appropriate local projected CRS (e.g., `EPSG:5259` / `EPSG:32636` for Ankara) or `GEOGRAPHY` types for accurate metric distance and area computations.
* **NFR2 (Data & Spatial Integrity):** Relational constraints (PK/FK) and spatial validation rules (`ST_IsValid`) shall prevent orphaned reports and invalid geometries.
* **NFR3 (Security & Privacy):** Role-Based Access Control (RBAC) shall restrict inspection logging and status verification to authorized personnel while protecting personal user data.

## Author
**Nil Işıl**
