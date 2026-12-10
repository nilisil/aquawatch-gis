// Comprehensive Konya-Wide Water Sources Dataset (69 Points across 24 Districts)
const konyaLocations = [
    // Central Districts (Selçuklu, Meram, Karatay)
    { name: "Mevlana Meydanı Sebili", district: "Karatay", lat: 37.8714, lng: 32.5052, cat: "Potable", st: "Active", app: true },
    { name: "Alaaddin Tepesi Park Çeşmesi", district: "Selçuklu", lat: 37.8726, lng: 32.4925, cat: "Potable", st: "Active", app: true },
    { name: "Kültürpark Ana İçme Noktası", district: "Selçuklu", lat: 37.8768, lng: 32.4889, cat: "Potable", st: "Active", app: true },
    { name: "Meram Bağları Tarihi Çeşme", district: "Meram", lat: 37.8542, lng: 32.4350, cat: "Potable", st: "Active", app: true },
    { name: "Bosna Hersek Kampüs Su İstasyonu", district: "Selçuklu", lat: 38.0155, lng: 32.5180, cat: "Potable", st: "Active", app: true },
    { name: "Karatay Şehir Parkı Sulama & Temizlik", district: "Karatay", lat: 37.8650, lng: 32.5340, cat: "CleanUtility", st: "Active", app: true },
    { name: "Yazır Mahalle Parkı Kullanım Suyu", district: "Selçuklu", lat: 37.9420, lng: 32.4950, cat: "CleanUtility", st: "Active", app: true },
    { name: "Zafer Yaya Bölgesi Çeşmesi", district: "Meram", lat: 37.8695, lng: 32.4890, cat: "Potable", st: "Maintenance", app: true },
    { name: "Sille Baraj Parkı Kullanım Noktası", district: "Selçuklu", lat: 37.9260, lng: 32.4210, cat: "CleanUtility", st: "Active", app: true },
    { name: "Hocacihan Parkı İçme Çeşmesi", district: "Selçuklu", lat: 37.8820, lng: 32.4580, cat: "Potable", st: "Active", app: true },
    { name: "Kozağaç Parkı Su Noktası", district: "Meram", lat: 37.8210, lng: 32.4650, cat: "Potable", st: "Active", app: true },
    { name: "Fetihkent Parkı Kullanım Suyu", district: "Karatay", lat: 37.8840, lng: 32.5280, cat: "CleanUtility", st: "Active", app: true },
    { name: "Otogar Meydanı Sebili", district: "Selçuklu", lat: 37.9510, lng: 32.5120, cat: "Potable", st: "Active", app: true },
    { name: "Adliye Parkı Çeşmesi", district: "Karatay", lat: 37.8580, lng: 32.5480, cat: "Potable", st: "Active", app: true },
    { name: "Dutlu Kırı Parkı İçme Suyu", district: "Meram", lat: 37.8390, lng: 32.4410, cat: "Potable", st: "Active", app: true },

    // Northern Konya (Kulu, Cihanbeyli, Altınekin, Sarayönü, Kadınhanı, Yunak, Çeltik, Tuzlukçu)
    { name: "Kulu Düden Gölü Park Çeşmesi", district: "Kulu", lat: 39.0910, lng: 33.0780, cat: "Potable", st: "Active", app: true },
    { name: "Kulu Merkez Camii Sebili", district: "Kulu", lat: 39.0945, lng: 33.0815, cat: "Potable", st: "Active", app: true },
    { name: "Kulu Sanayi Kullanım Suyu", district: "Kulu", lat: 39.0750, lng: 33.0650, cat: "CleanUtility", st: "Active", app: true },
    { name: "Cihanbeyli Belediye Parkı Çeşmesi", district: "Cihanbeyli", lat: 38.6580, lng: 32.9240, cat: "Potable", st: "Active", app: true },
    { name: "Cihanbeyli Gölyazı Kullanım Noktası", district: "Cihanbeyli", lat: 38.5420, lng: 33.2150, cat: "CleanUtility", st: "Active", app: true },
    { name: "Cihanbeyli Yeniceoba Çeşmesi", district: "Cihanbeyli", lat: 38.8850, lng: 32.7820, cat: "Potable", st: "Maintenance", app: true },
    { name: "Altınekin Merkez Park Çeşmesi", district: "Altınekin", lat: 38.3080, lng: 32.8710, cat: "Potable", st: "Active", app: true },
    { name: "Altınekin Zıvarık Kullanım Suyu", district: "Altınekin", lat: 38.3150, lng: 32.8850, cat: "CleanUtility", st: "Active", app: true },
    { name: "Sarayönü İstasyon Parkı Sebili", district: "Sarayönü", lat: 38.2620, lng: 32.4040, cat: "Potable", st: "Active", app: true },
    { name: "Sarayönü Ladik Tarihi Çeşme", district: "Sarayönü", lat: 38.1750, lng: 32.4380, cat: "Potable", st: "Active", app: true },
    { name: "Kadınhanı Meydan Çeşmesi", district: "Kadınhanı", lat: 38.2390, lng: 32.2110, cat: "Potable", st: "Active", app: true },
    { name: "Kadınhanı Park Sulama Noktası", district: "Kadınhanı", lat: 38.2450, lng: 32.2250, cat: "CleanUtility", st: "Active", app: true },
    { name: "Yunak Merkez Park Sebili", district: "Yunak", lat: 38.8140, lng: 31.7320, cat: "Potable", st: "Active", app: true },
    { name: "Yunak Turgut Kasabası Çeşmesi", district: "Yunak", lat: 38.6850, lng: 31.8450, cat: "CleanUtility", st: "Active", app: true },
    { name: "Çeltik İlçe Meydanı Çeşmesi", district: "Çeltik", lat: 39.0280, lng: 31.7920, cat: "Potable", st: "Active", app: true },
    { name: "Tuzlukçu Belediye Parkı Su Noktası", district: "Tuzlukçu", lat: 38.4760, lng: 31.6280, cat: "Potable", st: "Active", app: true },

    // Western Konya (Beyşehir, Seydişehir, Akşehir, Ilgın, Doğanhisar, Hüyük, Derebucak)
    { name: "Beyşehir Göl Kenarı Sebili", district: "Beyşehir", lat: 37.6780, lng: 31.7210, cat: "Potable", st: "Active", app: true },
    { name: "Beyşehir Eşrefoğlu Meydan Çeşmesi", district: "Beyşehir", lat: 37.6835, lng: 31.7185, cat: "Potable", st: "Active", app: true },
    { name: "Beyşehir Karaburun Kullanım Suyu", district: "Beyşehir", lat: 37.7520, lng: 31.6450, cat: "CleanUtility", st: "Active", app: true },
    { name: "Seydişehir Kuğulu Park Çeşmesi", district: "Seydişehir", lat: 37.4190, lng: 31.8450, cat: "Potable", st: "Active", app: true },
    { name: "Seydişehir Merkez Meydan Sebili", district: "Seydişehir", lat: 37.4185, lng: 31.8490, cat: "Potable", st: "Active", app: true },
    { name: "Seydişehir Termal Bölge Kullanım Suyu", district: "Seydişehir", lat: 37.4320, lng: 31.8620, cat: "CleanUtility", st: "Maintenance", app: true },
    { name: "Akşehir Nasreddin Hoca Meydan Çeşmesi", district: "Akşehir", lat: 38.3560, lng: 31.4160, cat: "Potable", st: "Active", app: true },
    { name: "Akşehir Hıdırlık Mesire Su Noktası", district: "Akşehir", lat: 38.3480, lng: 31.4090, cat: "Potable", st: "Active", app: true },
    { name: "Akşehir Park Kullanım Suyu", district: "Akşehir", lat: 38.3620, lng: 31.4250, cat: "CleanUtility", st: "Active", app: true },
    { name: "Ilgın Kaplıcalar Bölgesi Sebili", district: "Ilgın", lat: 38.2810, lng: 31.9120, cat: "Potable", st: "Active", app: true },
    { name: "Ilgın Fahrettin Altay Park Çeşmesi", district: "Ilgın", lat: 38.2780, lng: 31.9180, cat: "CleanUtility", st: "Active", app: true },
    { name: "Doğanhisar Merkez Park Çeşmesi", district: "Doğanhisar", lat: 38.1460, lng: 31.6760, cat: "Potable", st: "Active", app: true },
    { name: "Hüyük Göl Kıyısı Kullanım Suyu", district: "Hüyük", lat: 37.9480, lng: 31.5960, cat: "CleanUtility", st: "Active", app: true },
    { name: "Derebucak Çamlık Mesire Çeşmesi", district: "Derebucak", lat: 37.3920, lng: 31.5080, cat: "Potable", st: "Active", app: true },

    // Southern Konya (Çumra, Bozkır, Hadim, Taşkent, Güneysınır, Ahırlı, Yalıhüyük)
    { name: "Çumra Merkez Park Sebili", district: "Çumra", lat: 37.5730, lng: 32.7740, cat: "Potable", st: "Active", app: true },
    { name: "Çumra Çatalhöyük Ziyaretçi Çeşmesi", district: "Çumra", lat: 37.6670, lng: 32.8280, cat: "Potable", st: "Active", app: true },
    { name: "Çumra Sulama Kanalı Yanı Kullanım Suyu", district: "Çumra", lat: 37.5650, lng: 32.7900, cat: "CleanUtility", st: "Active", app: true },
    { name: "Bozkır Çarşamba Çayı Park Çeşmesi", district: "Bozkır", lat: 37.1890, lng: 32.2460, cat: "Potable", st: "Active", app: true },
    { name: "Bozkır Hisarlık Yayla Suyu", district: "Bozkır", lat: 37.1520, lng: 32.2150, cat: "Potable", st: "Active", app: true },
    { name: "Hadim Yerköprü Şelalesi Çeşmesi", district: "Hadim", lat: 37.0680, lng: 32.4520, cat: "Potable", st: "Active", app: true },
    { name: "Hadim Merkez Meydan Sebili", district: "Hadim", lat: 36.9880, lng: 32.4560, cat: "Potable", st: "Active", app: true },
    { name: "Taşkent Sultan Pınarı Çeşmesi", district: "Taşkent", lat: 36.9240, lng: 32.4920, cat: "Potable", st: "Active", app: true },
    { name: "Güneysınır Merkez Park Su Noktası", district: "Güneysınır", lat: 37.2650, lng: 32.7240, cat: "CleanUtility", st: "Active", app: true },
    { name: "Ahırlı Merkez Çeşmesi", district: "Ahırlı", lat: 37.2390, lng: 32.1210, cat: "Potable", st: "Active", app: true },
    { name: "Yalıhüyük Suğla Gölü Park Çeşmesi", district: "Yalıhüyük", lat: 37.3010, lng: 32.0850, cat: "CleanUtility", st: "Active", app: true },

    // Eastern Konya (Ereğli, Karapınar, Emirgazi, Halkapınar)
    { name: "Ereğli Atatürk Parkı Su Noktası", district: "Ereğli", lat: 37.5120, lng: 34.0480, cat: "CleanUtility", st: "Active", app: true },
    { name: "Ereğli Ulu Camii Meydan Sebili", district: "Ereğli", lat: 37.5145, lng: 34.0510, cat: "Potable", st: "Active", app: true },
    { name: "Ereğli İvriz Kaya Anıtı Kaynak Suyu", district: "Ereğli", lat: 37.4090, lng: 34.1720, cat: "Potable", st: "Active", app: true },
    { name: "Ereğli İstasyon Parkı Çeşmesi", district: "Ereğli", lat: 37.5080, lng: 34.0410, cat: "Potable", st: "Maintenance", app: true },
    { name: "Karapınar Meke Gölü Seyir Çeşmesi", district: "Karapınar", lat: 37.6850, lng: 33.6380, cat: "Potable", st: "Active", app: true },
    { name: "Karapınar Merkez Park Sebili", district: "Karapınar", lat: 37.7160, lng: 33.5510, cat: "Potable", st: "Active", app: true },
    { name: "Karapınar Tarım Kullanım Suyu", district: "Karapınar", lat: 37.7240, lng: 33.5680, cat: "CleanUtility", st: "Active", app: true },
    { name: "Emirgazi Meydan Çeşmesi", district: "Emirgazi", lat: 37.9020, lng: 33.8380, cat: "Potable", st: "Active", app: true },
    { name: "Halkapınar Zanapa Kaynak Çeşmesi", district: "Halkapınar", lat: 37.4320, lng: 34.1880, cat: "Potable", st: "Active", app: true },

    // Pending Citizen Suggestions Across Konya (Hidden until Reviewer approves)
    { name: "Aydınlıkevler Parkı Yeni Çeşme Önerisi", district: "Selçuklu", lat: 37.8950, lng: 32.4980, cat: "Potable", st: "Pending", app: false },
    { name: "Havzan Mahallesi Sokak Çeşmesi", district: "Meram", lat: 37.8610, lng: 32.4720, cat: "CleanUtility", st: "Pending", app: false },
    { name: "Kulu Yeni Mahalle Park Önerisi", district: "Kulu", lat: 39.0880, lng: 33.0910, cat: "Potable", st: "Pending", app: false },
    { name: "Beyşehir Yeni Sahil Yolu Sebili", district: "Beyşehir", lat: 37.6720, lng: 31.7290, cat: "Potable", st: "Pending", app: false },
    { name: "Ereğli Cahı Mahallesi Kullanım Suyu", district: "Ereğli", lat: 37.5210, lng: 34.0620, cat: "CleanUtility", st: "Pending", app: false }
];

let waterSources = konyaLocations.map((loc, idx) => ({
    id: idx + 1,
    name: loc.name,
    district: loc.district,
    category: loc.cat,
    status: loc.st,
    is_approved: loc.app,
    lat: loc.lat,
    lng: loc.lng,
    ph: loc.app ? (7.0 + ((idx % 9) * 0.1)).toFixed(1) : null,
    ntu: loc.app ? (loc.cat === "Potable" ? (0.3 + (idx % 5) * 0.1).toFixed(1) : (1.5 + (idx % 4) * 0.3).toFixed(1)) : null,
    last_audit: loc.app ? `2026-12-0${(idx % 8) + 1}` : "Awaiting Field Survey"
}));

// ==========================================
// PAGE 1: INTERACTIVE MAP (index.html)
// ==========================================
if (document.getElementById('map')) {
    const map = L.map('map').setView([38.05, 32.65], 8);

    // 1. Esri World Street Map (Keyless, no Referer block, reliable street basemap)
    const esriStreet = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri | Data &copy; OpenStreetMap contributors | AquaWatch GIS',
        maxZoom: 19
    }).addTo(map);

    // 2. OpenStreetMap Deutschland (Keyless OSM mirror that works cleanly on GitHub Pages)
    const osmDE = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors | AquaWatch GIS',
        maxZoom: 18
    });

    // 3. Esri Satellite Imagery
    const esriSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
    });

    L.control.layers({
        "Street Map (OSM / Esri)": esriStreet,
        "OpenStreetMap (Standard)": osmDE,
        "Satellite Imagery": esriSatellite
    }).addTo(map);

    let currentRole = 'Citizen';
    let interactionMode = null;
    let markersLayer = L.layerGroup().addTo(map);
    let analysisLayer = L.layerGroup().addTo(map);

    function getMarkerIcon(src) {
        if (!src.is_approved) {
            return L.divIcon({
                className: '',
                html: `<div class="custom-pin pin-pending"><i class="fa-solid fa-hourglass-half"></i></div>`,
                iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26]
            });
        }
        if (src.status === 'Maintenance') {
            return L.divIcon({
                className: '',
                html: `<div class="custom-pin pin-maintenance"><i class="fa-solid fa-triangle-exclamation"></i></div>`,
                iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26]
            });
        }
        if (src.category === 'Potable') {
            return L.divIcon({
                className: '',
                html: `<div class="custom-pin pin-potable"><i class="fa-solid fa-droplet"></i></div>`,
                iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26]
            });
        }
        return L.divIcon({
            className: '',
            html: `<div class="custom-pin pin-utility"><i class="fa-solid fa-faucet-drip"></i></div>`,
            iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26]
        });
    }

    window.renderMap = function () {
        markersLayer.clearLayers();
        const showPotable = document.getElementById('chkPotable').checked;
        const showUtility = document.getElementById('chkUtility').checked;
        const showMaint = document.getElementById('chkMaintenance').checked;
        const showPending = document.getElementById('chkPending').checked;

        let potableCount = 0, utilityCount = 0, pendingCount = 0;
        const reportSelect = document.getElementById('reportSourceSelect');
        reportSelect.innerHTML = '';

        waterSources.forEach(src => {
            if (!src.is_approved) pendingCount++;
            else if (src.category === 'Potable') potableCount++;
            else utilityCount++;

            if (src.is_approved) {
                const opt = document.createElement('option');
                opt.value = src.id;
                opt.textContent = `${src.name} (${src.district})`;
                reportSelect.appendChild(opt);
            }

            if (!src.is_approved && (currentRole !== 'DataReviewer' || !showPending)) return;
            if (src.is_approved && src.status === 'Maintenance' && !showMaint) return;
            if (src.is_approved && src.status === 'Active' && src.category === 'Potable' && !showPotable) return;
            if (src.is_approved && src.status === 'Active' && src.category === 'CleanUtility' && !showUtility) return;

            const statusColor = !src.is_approved ? '#a855f7' : (src.status === 'Active' ? '#10b981' : '#f97316');
            const popupHtml = `
                <div class="popup-title">${src.name}</div>
                <div class="popup-meta">
                    <b>Location:</b> ${src.district}, Konya<br/>
                    <b>Category:</b> ${src.category === 'Potable' ? 'Potable Drinking Water' : 'Clean Utility Water'}<br/>
                    <b>Field Audit:</b> ${src.ph ? `pH ${src.ph} | ${src.ntu} NTU` : 'Pending Survey'}<br/>
                    <b>Last Check:</b> ${src.last_audit}<br/>
                    <span class="status-pill" style="background:${statusColor}; color:#fff;">
                        ${src.is_approved ? src.status : 'Pending Municipal Approval'}
                    </span>
                </div>
            `;

            L.marker([src.lat, src.lng], { icon: getMarkerIcon(src) })
                .bindPopup(popupHtml)
                .addTo(markersLayer);
        });

        document.getElementById('statPotable').textContent = potableCount;
        document.getElementById('statUtility').textContent = utilityCount;
        document.getElementById('statPending').textContent = pendingCount;

        renderReviewerQueue();
    };

    window.zoomToRegion = function (region) {
        const views = {
            all: [[38.05, 32.65], 8],
            center: [[37.88, 32.49], 12],
            north: [[38.75, 32.65], 9],
            west: [[37.85, 31.65], 9],
            south: [[37.25, 32.45], 9],
            east: [[37.60, 33.85], 9]
        };
        if (views[region]) map.setView(views[region][0], views[region][1]);
    };

    window.setRole = function (role) {
        currentRole = role;
        document.getElementById('btnCitizenMode').classList.toggle('active', role === 'Citizen');
        document.getElementById('btnReviewerMode').classList.toggle('active', role === 'DataReviewer');
        document.getElementById('reviewerPanel').style.display = role === 'DataReviewer' ? 'block' : 'none';
        document.getElementById('pendingFilterRow').style.display = role === 'DataReviewer' ? 'flex' : 'none';
        renderMap();
    };

    function renderReviewerQueue() {
        const container = document.getElementById('pendingList');
        const pending = waterSources.filter(s => !s.is_approved);
        if (pending.length === 0) {
            container.innerHTML = '<div class="coord-hint">No pending water source suggestions.</div>';
            return;
        }
        container.innerHTML = pending.map(s => `
            <div class="queue-item">
                <strong>${s.name}</strong><br/>
                <span>${s.district} • ${s.category} (${s.lat.toFixed(4)}, ${s.lng.toFixed(4)})</span>
                <div class="queue-actions">
                    <button class="btn-approve" onclick="approveSource(${s.id})"><i class="fa-solid fa-check"></i> Approve & Publish</button>
                    <button class="btn-reject" onclick="rejectSource(${s.id})"><i class="fa-solid fa-xmark"></i> Reject</button>
                </div>
            </div>
        `).join('');
    }

    window.approveSource = function (id) {
        const src = waterSources.find(s => s.id === id);
        if (src) {
            src.is_approved = true;
            src.status = 'Active';
            src.ph = '7.2';
            src.ntu = '0.4';
            src.last_audit = '2026-12-10 (Approved)';
            renderMap();
        }
    };

    window.rejectSource = function (id) {
        waterSources = waterSources.filter(s => s.id !== id);
        renderMap();
    };

    window.toggleForm = function (formId) {
        const target = document.getElementById(formId);
        const isVisible = target.classList.contains('visible');
        document.getElementById('suggestForm').classList.remove('visible');
        document.getElementById('reportForm').classList.remove('visible');
        if (!isVisible) {
            target.classList.add('visible');
            if (formId === 'suggestForm') {
                interactionMode = 'suggest';
                document.getElementById('toolStatus').textContent = 'Click anywhere on the Konya map to place the suggested source.';
            }
        } else {
            interactionMode = null;
        }
    };

    window.activateNearestTool = function () {
        interactionMode = 'nearest';
        document.getElementById('toolStatus').textContent = 'Click anywhere in Konya on the map to find the nearest active potable water source!';
    };

    map.on('click', function (e) {
        const { lat, lng } = e.latlng;

        if (interactionMode === 'suggest') {
            document.getElementById('newSourceCoords').value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
            document.getElementById('toolStatus').textContent = 'Location captured! Fill in details and submit.';
        } else if (interactionMode === 'nearest') {
            analysisLayer.clearLayers();
            const activePotable = waterSources.filter(s => s.is_approved && s.status === 'Active' && s.category === 'Potable');
            if (activePotable.length === 0) return;

            const userPt = turf.point([lng, lat]);
            const pts = turf.featureCollection(activePotable.map(s => turf.point([s.lng, s.lat], s)));
            const nearest = turf.nearestPoint(userPt, pts);
            const distKm = turf.distance(userPt, nearest, { units: 'kilometers' });

            L.circleMarker([lat, lng], { radius: 7, color: '#ef4444', fillColor: '#ef4444', fillOpacity: 1 })
                .bindPopup('<b>Your Selected Location</b>').addTo(analysisLayer);

            L.polyline([[lat, lng], [nearest.properties.lat, nearest.properties.lng]], { color: '#0284c7', weight: 4, dashArray: '6 6' })
                .addTo(analysisLayer);

            document.getElementById('toolStatus').innerHTML =
                `Nearest Potable Source: <b>${nearest.properties.name}</b> (${distKm < 1 ? (distKm * 1000).toFixed(0) + ' m' : distKm.toFixed(2) + ' km'} away)`;
            interactionMode = null;
        }
    });

    window.submitNewSource = function (e) {
        e.preventDefault();
        const coords = document.getElementById('newSourceCoords').value.split(',').map(Number);
        if (coords.length !== 2 || isNaN(coords[0])) return;

        waterSources.push({
            id: Date.now(),
            name: document.getElementById('newSourceName').value,
            district: document.getElementById('newSourceDistrict').value,
            category: document.getElementById('newSourceCategory').value,
            status: 'Pending',
            is_approved: false,
            lat: coords[0],
            lng: coords[1],
            ph: null,
            ntu: null,
            last_audit: 'Awaiting Field Survey'
        });

        e.target.reset();
        document.getElementById('suggestForm').classList.remove('visible');
        interactionMode = null;
        document.getElementById('toolStatus').textContent = 'Submitted! Hidden from public map until Municipality Reviewer approves.';
        renderMap();
    };

    window.submitIssueReport = function (e) {
        e.preventDefault();
        const sourceId = Number(document.getElementById('reportSourceSelect').value);
        const src = waterSources.find(s => s.id === sourceId);
        if (src) {
            src.status = 'Maintenance';
            renderMap();
        }
        e.target.reset();
        document.getElementById('reportForm').classList.remove('visible');
        document.getElementById('toolStatus').textContent = 'Issue reported to municipality! Source marked as Maintenance.';
    };

    renderMap();
}

// ==========================================
// PAGE 2: DIRECTORY TABLE (su_kaynaklari.html)
// ==========================================
if (document.getElementById('directoryTableBody')) {
    window.filterDirectory = function () {
        const q = document.getElementById('searchInput').value.toLowerCase();
        const cat = document.getElementById('categoryFilter').value;
        const st = document.getElementById('statusFilter').value;

        // Only approved sources are publicly visible
        const filtered = waterSources.filter(s => {
            if (!s.is_approved) return false;
            const matchesText = s.name.toLowerCase().includes(q) || s.district.toLowerCase().includes(q);
            const matchesCat = (cat === 'ALL') || (s.category === cat);
            const matchesSt = (st === 'ALL') || (s.status === st);
            return matchesText && matchesCat && matchesSt;
        });

        document.getElementById('visibleCount').textContent = filtered.length;
        const tbody = document.getElementById('directoryTableBody');
        tbody.innerHTML = filtered.map(s => `
            <tr>
                <td>#${s.id}</td>
                <td><strong>${s.name}</strong></td>
                <td>${s.district}</td>
                <td>${s.category === 'Potable' ? '<span style="color:#38bdf8;">💧 Potable</span>' : '<span style="color:#10b981;">🚰 Clean Utility</span>'}</td>
                <td>${s.status === 'Active' ? '<span style="color:#10b981;">Active</span>' : '<span style="color:#f97316;">Maintenance</span>'}</td>
                <td>pH ${s.ph} | ${s.ntu} NTU</td>
                <td>${s.lat.toFixed(4)}, ${s.lng.toFixed(4)}</td>
                <td>${s.last_audit}</td>
            </tr>
        `).join('');
    };

    filterDirectory();
}