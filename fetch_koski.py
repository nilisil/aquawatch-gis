#!/usr/bin/env python3
"""Fetch KOSKI's public fountain records and build the local browser dataset."""

import json
from pathlib import Path

import requests


SOURCE_URL = "https://konyacesmeleri.koski.gov.tr/tatlisu-cesme-filtrele"
OUTPUT_PATH = Path(__file__).with_name("koski_data.js")
CATEGORIES = (
    ("Historic", "locations"),
    ("SweetWater", "locationsTatli"),
    ("Street", "locationsSokak"),
)


def main():
    response = requests.get(
        SOURCE_URL,
        headers={"X-Requested-With": "XMLHttpRequest", "Accept": "application/json"},
        timeout=30,
    )
    response.raise_for_status()
    payload = response.json()

    fountains = []
    for category, key in CATEGORIES:
        records = payload.get(key)
        if not isinstance(records, list) or not records:
            raise ValueError(f"KOSKI response did not contain fountain records in {key!r}")

        for index, record in enumerate(records, start=1):
            try:
                lat = float(record["x"])
                lng = float(record["y"])
            except (KeyError, TypeError, ValueError):
                continue
            if not (-90 <= lat <= 90 and -180 <= lng <= 180):
                continue

            name = (record.get("cesme_adi") or "").strip()
            address = record.get("adres") or record.get("yapinin_mevkii") or record.get("mahalle") or ""
            if not name:
                name = address.strip()
            if not name:
                continue

            fountains.append(
                {
                    "id": f"{category.lower()}-{index}",
                    "name": name,
                    "district": record.get("ilce") or "",
                    "category": category,
                    "lat": lat,
                    "lng": lng,
                    "officialStatus": record.get("denetim"),
                    "address": address,
                }
            )

    if not fountains:
        raise ValueError("KOSKI response contained no records with valid coordinates")

    output = "window.KOSKI_FOUNTAINS = " + json.dumps(
        fountains, ensure_ascii=False, indent=2
    ) + ";\n"
    OUTPUT_PATH.write_text(output, encoding="utf-8")
    print(f"Wrote {len(fountains)} fountains to {OUTPUT_PATH.name}")
    for category, _ in CATEGORIES:
        count = sum(item["category"] == category for item in fountains)
        print(f"  {category}: {count}")


if __name__ == "__main__":
    main()
