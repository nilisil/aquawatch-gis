# AquaWatch GIS: Clean & Potable Water Access Map

## 1. Project Overview & Study Area
**AquaWatch GIS** is a web-based Geographic Information System (Web GIS) designed to map clean and potable water sources, analyze spatial access, and manage citizen reports under municipal control.

* **Global Design, Local Pilot:** The database structure is designed to work anywhere in the world (`EPSG:4326`), while **Konya, Türkiye** is selected as the pilot study area for database implementation and spatial testing.
* **Water Source Categories:** The map displays two main categories with different icons:
  1. **Potable Water Sources:** Public drinking fountains, clean tap water points, and water refill stations.
  2. **Clean Utility Water Sources:** Clean water points suitable for general cleaning, agriculture, or emergency non-drinking use.
* **Approval Workflow:** Citizens can suggest new water sources on the map, but **new sources remain hidden from the public map until they are checked and approved by the municipality.**

---

## 2. UN Sustainable Development Goals (UN SDGs)
This project supports two key United Nations Sustainable Development Goals:

* **SDG 6: Clean Water and Sanitation**
  * **Target 6.1:** *Safe and affordable drinking water for all.* The system helps municipalities see which districts in Konya have enough drinking water points and which areas need new ones.
  * **Target 6.b:** *Local community participation.* Citizens can report broken fountains, water pollution, or suggest new water points directly to the municipality.
* **SDG 11: Sustainable Cities and Communities**
  * **Target 11.5:** Helps cities stay prepared during droughts or emergencies by keeping an accurate, verified map of all active clean water sources.

---

## 3. Geospatial Engineering Process & Problem Definition
### Problem Statement
In large cities like Konya, public water sources are not distributed equally across all districts. Also, municipal teams often learn late when a public fountain breaks down or water becomes dirty. Meanwhile, unverified user data on public maps can mislead citizens.

### Engineering Workflow
1. **Accessibility & Buffer Analysis:** Creating walking-distance buffers (e.g., 300 m and 500 m) around approved water sources (`Point`) and intersecting them with Konya district boundaries (`Polygon`) to find underserved neighborhoods.
2. **Crowdsourced Reporting & Spatial Matching:** Linking citizen issue reports (`Point`) to the nearest water source (`ST_DWithin`) so municipal teams can see problem areas on their dashboard.
3. **Two-Step Verification Process:** Separating *Pending (Unverified)* user submissions from *Approved (Public)* water sources to guarantee map accuracy and public health safety.

---

## 4. Legal and Ethical Aspects
### Legal Aspects
* **Personal Data Protection (KVKK / GDPR):** User names, emails, and passwords are kept private. Location coordinates are collected only when a user submits a report or suggests a water source, with clear user consent.
* **Drinking Water Standards:** Potable water labels are only given after field tests meet national health regulations (*İnsani Tüketim Amaçlı Sular Hakkında Yönetmelik*).
* **Open Data Rules:** District boundaries and base maps follow open data licenses such as OpenStreetMap (`ODbL`).

### Ethical Principles
* **Public Health Safety:** Citizens cannot publish unverified water sources directly to the public map. Every new source must pass municipal inspection so nobody drinks unsafe water by mistake.
* **Fair Access (Spatial Equity):** Combining citizen reports with spatial buffer analysis ensures that rural or low-income districts in Konya receive equal attention, not just areas with high smartphone usage.

---

## 5. Mini-World Definition & Stakeholders (Actors)
### Mini-World
> *"The system stores administrative districts (Konya), public water sources (potable and clean utility water), system users (citizens and municipal staff), citizen issue reports, and field inspection records. All citizen suggestions stay pending until verified by the municipal team."*

### Stakeholders (Actors)
1. **Citizen:**
   * Views approved potable and clean water sources on the map with different icons.
   * Sends issue reports (e.g., *broken tap, no water, dirty water*) to the municipality system.
   * Suggests new water source locations (saved as *Pending* until approved).
2. **Municipal Field Survey Team:**
   * Visits reported water sources and newly suggested locations in the field.
   * Tests water quality (pH, cleanliness) and checks physical condition.
   * Submits field inspection reports to the system.
3. **Municipal Data Reviewer:**
   * Reviews citizen suggestions and field survey reports.
   * Approves or rejects new water sources (making approved ones visible on the public map).
   * Updates source status (*Active, Under Maintenance, Out of Service*) and analyzes district water coverage.

---

## 6. System Requirements
### Functional Requirements (FR)
* **FR1 (Categorized Map Display):** The system shall store and display approved water sources using distinct icons for *Potable Water* and *Clean Utility Water*.
* **FR2 (Citizen Issue Reporting):** Registered citizens shall be able to submit geolocated problem reports that go directly to the municipal dashboard.
* **FR3 (New Source Suggestion & Approval):** Citizens shall be able to propose new water points, which remain hidden (`is_approved = FALSE`) until verified by the Municipal Data Reviewer.
* **FR4 (Field Inspection Management):** The Field Survey Team shall record water quality test results and maintenance status for each water point.
* **FR5 (Spatial Querying & Coverage):** Users shall be able to find the nearest active potable water source, and planners shall calculate district-level buffer coverage in Konya.

### Non-Functional Requirements (NFR)
* **NFR1 (Spatial Reference System):** Data shall be stored in `EPSG:4326` (WGS 84) for global compatibility and projected to `EPSG:5255` / `EPSG:32636` (or `GEOGRAPHY`) for accurate distance and buffer calculations in Konya.
* **NFR2 (Data Integrity):** Primary/Foreign keys and geometry checks (`ST_IsValid`) shall prevent invalid locations or missing links.
* **NFR3 (Role-Based Access Control):** Only authorized municipal staff can approve water sources or change official water quality statuses.


## Author
**Nil Işıl**
