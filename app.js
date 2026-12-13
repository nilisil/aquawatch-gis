// ==========================================
// 1. I18N DICTIONARY (TR DEFAULT + EN SUPPORT)
// ==========================================
const I18N = {
    tr: {
        nav_inventory: "Envanter",
        nav_citizen_login: "Vatandaş Girişi",
        nav_muni_login: "Belediye Girişi",
        btn_logout: "Çıkış",
        nav_map: "Harita",
        sheet_title: "Katmanlar ve Araçlar",
        sec_region: "Bölge Seçimi",
        lbl_region: "Konya Alt Bölgesi",
        reg_all: "Tüm Konya İli",
        reg_center: "Konya Merkez (Selçuklu / Meram / Karatay)",
        reg_north: "Kuzey Ovaları (Cihanbeyli / Kulu / Altınekin)",
        reg_west: "Batı Göller Bölgesi (Beyşehir / Seydişehir / Akşehir)",
        reg_south: "Güney Yaylaları (Bozkır / Hadim / Taşkent)",
        reg_east: "Doğu Havzası (Ereğli / Karapınar / Halkapınar)",
        sec_legend: "Katmanlar ve Lejant",
        activity_feed_title: "Son Gelişmeler ve Bildirimler",
        activity_feed_empty: "Henüz yeni bir gelişme veya bildirim yok.",
        activity_source_added: "Yeni kaynak eklendi",
        activity_source_approved: "Kaynak onaylandı",
        activity_issue_reported: "Arıza bildirimi",
        activity_maintenance_alert: "Bakım uyarısı",
        activity_quality_verified: "Su kalitesi doğrulandı",
        activity_citizen_request: "Vatandaş kaynak önerisi",
        activity_detail_zafer: "Hat kontrolü ve vana bakımı sürüyor.",
        activity_detail_cihanbeyli: "Basınç kontrolü ve şebeke yıkaması sürüyor.",
        activity_detail_quality: "pH/NTU ölçümü doğrulandı",
        activity_detail_request: "Yeni çeşme önerisi belediye onayı bekliyor.",
        leg_potable: "İçilebilir Su",
        leg_utility: "Kullanım Suyu",
        leg_maintenance: "Bakımda",
        leg_pending: "Onay Bekliyor",
        sec_actions: "Eylemler",
        btn_nearest: "En Yakın İçilebilir Suyu Bul",
        btn_suggest: "Kaynak Öner",
        btn_report: "Sorun Bildir",
        form_suggest_title: "Yeni Su Kaynağı Öner",
        lbl_src_name: "Kaynak Adı",
        lbl_district: "İlçe / Mahalle",
        lbl_category: "Kategori",
        lbl_coords: "Koordinat (Haritadan seçin)",
        btn_submit_review: "Onaya Gönder",
        form_report_title: "Arıza veya Kirlilik Bildir",
        lbl_select_src: "Su Kaynağı",
        lbl_issue_type: "Sorun Türü",
        iss_no_water: "Su Akmıyor",
        iss_dirty: "Kirli veya Bulanık Su",
        iss_broken: "Kırık Musluk / Sızıntı",
        lbl_desc: "Açıklama",
        btn_send_report: "Bildirimi Gönder",
        sec_muni_queue: "Belediye Onay Kuyruğu",
        sec_add_muni_user: "Belediye Kullanıcısı Tanımla (Admin)",
        lbl_fullname: "Ad Soyad",
        lbl_unit: "Birim / İlçe",
        btn_create_muni_user: "Belediye Hesabı Oluştur",
        btn_approve: "Onayla",
        btn_reject: "Reddet",
        queue_empty: "Onay bekleyen kaynak önerisi bulunmuyor.",
        msg_login_required: "Kaynak önermek veya sorun bildirmek için önce Vatandaş ya da Belediye girişi yapın.",
        msg_pick_suggest: "Önerilen nokta için harita üzerinde bir konuma tıklayın.",
        msg_pick_nearest: "En yakın içilebilir su kaynağını bulmak için haritada konumunuzu seçin.",
        msg_coords_ok: "Konum seçildi. Bilgileri doldurup gönderebilirsiniz.",
        msg_coords_err: "Lütfen önce harita üzerinden bir konum seçin.",
        msg_suggest_ok: "Öneri kaydedildi. Belediye onayından sonra haritada yayınlanacaktır.",
        msg_report_ok: "Bildirim iletildi. Kaynak durumu bakımda olarak güncellendi.",
        msg_nearest_res: "En yakın içilebilir su:",
        pop_district: "İlçe",
        pop_category: "Kategori",
        pop_status: "Durum",
        pop_quality: "Ölçüm",
        pop_audit: "Son Kontrol",
        st_active: "Aktif",
        st_pending: "Onay Bekliyor",
        layer_btn: "Altlık",
        dir_search_lbl: "Kaynak veya İlçe Ara",
        opt_all_cat: "Tüm Kategoriler",
        opt_all_st: "Tüm Durumlar",
        lbl_status: "Durum",
        th_district: "İlçe",
        th_quality: "Su Kalitesi (pH / NTU)",
        th_coords: "Koordinat",
        th_audit: "Son Denetim",
        dir_empty: "Eşleşen su kaynağı bulunamadı.",
        modal_auth_title: "Sistem Girişi",
        role_citizen: "Vatandaş",
        role_municipality: "Belediye",
        tab_login: "Giriş Yap",
        tab_register: "Kayıt Ol",
        muni_admin_only_note: "Belediye personeli için dış kayıt kapalıdır. Yalnızca sistem yöneticisi (Admin) tarafından tanımlanan e-posta ve şifre ile giriş yapılabilir.",
        lbl_email: "E-posta",
        lbl_password: "Şifre",
        lbl_first_name: "İsim",
        lbl_last_name: "Soyisim",
        lbl_tc: "T.C. Kimlik No",
        lbl_phone: "Telefon Numarası",
        btn_login: "Giriş Yap",
        btn_register: "Kayıt Ol",
        err_invalid_login: "E-posta veya şifre hatalı.",
        err_tc_invalid: "Lütfen geçerli 11 haneli T.C. Kimlik Numarası girin.",
        err_email_exists: "Bu e-posta adresi zaten kayıtlı.",
        ok_registered: "Kayıt tamamlandı ve oturum açıldı.",
        ok_muni_added: "Yeni belediye personeli hesabı oluşturuldu."
    },
    en: {
        nav_inventory: "Inventory",
        nav_citizen_login: "Citizen Login",
        nav_muni_login: "Municipality Login",
        btn_logout: "Logout",
        nav_map: "Map",
        sheet_title: "Layers & Tools",
        sec_region: "Region",
        lbl_region: "Konya Sub-Region",
        reg_all: "All Konya Province",
        reg_center: "Konya Center (Selçuklu / Meram / Karatay)",
        reg_north: "Northern Plains (Cihanbeyli / Kulu / Altınekin)",
        reg_west: "Western Lakes (Beyşehir / Seydişehir / Akşehir)",
        reg_south: "Southern Highlands (Bozkır / Hadim / Taşkent)",
        reg_east: "Eastern Basin (Ereğli / Karapınar / Halkapınar)",
        sec_legend: "Layers & Legend",
        activity_feed_title: "Live Activity & Issue Feed",
        activity_feed_empty: "There are no recent updates or reports.",
        activity_source_added: "New source added",
        activity_source_approved: "Source approved",
        activity_issue_reported: "Fault report",
        activity_maintenance_alert: "Maintenance alert",
        activity_quality_verified: "Water quality verified",
        activity_citizen_request: "Citizen source request",
        activity_detail_zafer: "Line inspection and valve maintenance are underway.",
        activity_detail_cihanbeyli: "Pressure checks and network flushing are underway.",
        activity_detail_quality: "pH/NTU readings verified",
        activity_detail_request: "The new fountain suggestion is awaiting municipal approval.",
        leg_potable: "Potable Water",
        leg_utility: "Utility Water",
        leg_maintenance: "Maintenance",
        leg_pending: "Pending Approval",
        sec_actions: "Actions",
        btn_nearest: "Find Nearest Potable Water",
        btn_suggest: "Suggest Source",
        btn_report: "Report Issue",
        form_suggest_title: "Suggest New Water Source",
        lbl_src_name: "Source Name",
        lbl_district: "District / Neighborhood",
        lbl_category: "Category",
        lbl_coords: "Coordinates (Pick on map)",
        btn_submit_review: "Submit for Review",
        form_report_title: "Report Fault or Contamination",
        lbl_select_src: "Water Source",
        lbl_issue_type: "Issue Type",
        iss_no_water: "No Water Flow",
        iss_dirty: "Turbid or Contaminated Water",
        iss_broken: "Broken Tap / Leak",
        lbl_desc: "Description",
        btn_send_report: "Send Report",
        sec_muni_queue: "Municipality Approval Queue",
        sec_add_muni_user: "Add Municipality Staff (Admin)",
        lbl_fullname: "Full Name",
        lbl_unit: "Department / District",
        btn_create_muni_user: "Create Municipality Account",
        btn_approve: "Approve",
        btn_reject: "Reject",
        queue_empty: "No pending source suggestions.",
        msg_login_required: "Please log in as a Citizen or Municipality user to suggest sources or report issues.",
        msg_pick_suggest: "Click on the map to set the suggested source location.",
        msg_pick_nearest: "Click your location on the map to find the nearest potable water.",
        msg_coords_ok: "Location captured. Complete the form and submit.",
        msg_coords_err: "Please select a location on the map first.",
        msg_suggest_ok: "Suggestion recorded. It will appear publicly once approved by the municipality.",
        msg_report_ok: "Report submitted. Source status updated to Maintenance.",
        msg_nearest_res: "Nearest potable water:",
        pop_district: "District",
        pop_category: "Category",
        pop_status: "Status",
        pop_quality: "Reading",
        pop_audit: "Last Check",
        st_active: "Active",
        st_pending: "Pending Approval",
        layer_btn: "Basemap",
        dir_search_lbl: "Search Source or District",
        opt_all_cat: "All Categories",
        opt_all_st: "All Statuses",
        lbl_status: "Status",
        th_district: "District",
        th_quality: "Water Quality (pH / NTU)",
        th_coords: "Coordinates",
        th_audit: "Last Audit",
        dir_empty: "No matching water sources found.",
        modal_auth_title: "Account Sign In",
        role_citizen: "Citizen",
        role_municipality: "Municipality",
        tab_login: "Sign In",
        tab_register: "Register",
        muni_admin_only_note: "Public registration is disabled for Municipality staff. Only accounts provisioned by the system Admin can sign in.",
        lbl_email: "Email",
        lbl_password: "Password",
        lbl_first_name: "First Name",
        lbl_last_name: "Last Name",
        lbl_tc: "Turkish ID Number (T.C.)",
        lbl_phone: "Phone Number",
        btn_login: "Sign In",
        btn_register: "Register",
        err_invalid_login: "Invalid email or password.",
        err_tc_invalid: "Please enter a valid 11-digit Turkish ID Number.",
        err_email_exists: "This email is already registered.",
        ok_registered: "Registration complete. You are now signed in.",
        ok_muni_added: "New municipality user account created."
    }
};

let currentLang = localStorage.getItem('aquawatch_lang') || 'tr';
let currentTheme = localStorage.getItem('aquawatch_theme') || 'light';

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

window.toggleTheme = function () {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('aquawatch_theme', currentTheme);
    applyTheme();
};

function applyLanguage() {
    document.documentElement.lang = currentLang;
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) langBtn.textContent = currentLang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    if (typeof window.updateBasemapControlLabels === 'function') window.updateBasemapControlLabels();

    const layerToggle = document.querySelector('.leaflet-control-layers-toggle');
    if (layerToggle) {
        layerToggle.setAttribute('data-label', t('layer_btn'));
        layerToggle.setAttribute('title', t('layer_btn'));
    }
    const mapLegend = document.getElementById('mapLegend');
    if (mapLegend) mapLegend.setAttribute('aria-label', t('sec_legend'));

    if (typeof updateAuthUI === 'function') updateAuthUI();
    if (typeof window.renderMap === 'function') window.renderMap();
    if (typeof window.filterDirectory === 'function') window.filterDirectory();
}

window.toggleLanguage = function () {
    currentLang = currentLang === 'tr' ? 'en' : 'tr';
    localStorage.setItem('aquawatch_lang', currentLang);
    applyLanguage();
};

applyTheme();

// ==========================================
// 2. AUTHENTICATION & USER STORE
// ==========================================
const DEFAULT_MUNICIPALITY_USERS = [
    {
        id: 'muni-admin-1',
        role: 'municipality',
        isAdmin: true,
        fullName: 'KOSKİ Sistem Yöneticisi',
        unit: 'Konya Büyükşehir / KOSKİ',
        email: 'admin@konya.bel.tr',
        password: '123'
    },
    {
        id: 'muni-staff-1',
        role: 'municipality',
        isAdmin: false,
        fullName: 'Su Kalite Denetim Birimi',
        unit: 'Selçuklu Şube',
        email: 'su@konya.bel.tr',
        password: '123'
    }
];

const DEFAULT_CITIZEN_USERS = [
    {
        id: 'cit-1',
        role: 'citizen',
        firstName: 'Ahmet',
        lastName: 'Yılmaz',
        tcNo: '10000000146',
        email: 'vatandas@ornek.com',
        phone: '0532 000 00 00',
        password: '123'
    }
];

function getMunicipalityUsers() {
    const stored = localStorage.getItem('aquawatch_muni_users');
    if (!stored) {
        localStorage.setItem('aquawatch_muni_users', JSON.stringify(DEFAULT_MUNICIPALITY_USERS));
        return [...DEFAULT_MUNICIPALITY_USERS];
    }
    return JSON.parse(stored);
}

function saveMunicipalityUsers(list) {
    localStorage.setItem('aquawatch_muni_users', JSON.stringify(list));
}

function getCitizenUsers() {
    const stored = localStorage.getItem('aquawatch_citizen_users');
    if (!stored) {
        localStorage.setItem('aquawatch_citizen_users', JSON.stringify(DEFAULT_CITIZEN_USERS));
        return [...DEFAULT_CITIZEN_USERS];
    }
    return JSON.parse(stored);
}

function saveCitizenUsers(list) {
    localStorage.setItem('aquawatch_citizen_users', JSON.stringify(list));
}

let currentUser = JSON.parse(localStorage.getItem('aquawatch_current_user') || 'null');
let modalRole = 'citizen';
let citizenSubMode = 'login';

function validateTurkishId(tc) {
    if (!/^[1-9][0-9]{10}$/.test(tc)) return false;
    const d = tc.split('').map(Number);
    const oddSum = d[0] + d[2] + d[4] + d[6] + d[8];
    const evenSum = d[1] + d[3] + d[5] + d[7];
    const d10 = ((oddSum * 7) - evenSum) % 10;
    const d11 = (d.slice(0, 10).reduce((a, b) => a + b, 0)) % 10;
    return d[9] === (d10 < 0 ? d10 + 10 : d10) && d[10] === d11;
}

window.openAuthModal = function (role = 'citizen') {
    const backdrop = document.getElementById('authModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.add('open');
    switchAuthRole(role);
};

window.closeAuthModal = function () {
    const backdrop = document.getElementById('authModalBackdrop');
    if (backdrop) backdrop.classList.remove('open');
    const fb = document.getElementById('authFeedback');
    if (fb) fb.textContent = '';
};

window.switchAuthRole = function (role) {
    modalRole = role;
    document.getElementById('tabCitizen').classList.toggle('active', role === 'citizen');
    document.getElementById('tabMunicipality').classList.toggle('active', role === 'municipality');

    const subtabs = document.getElementById('citizenSubtabs');
    const muniNote = document.getElementById('municipalityOnlyNote');
    const hint = document.getElementById('demoAccountHint');
    document.getElementById('authFeedback').textContent = '';

    if (role === 'municipality') {
        subtabs.style.display = 'none';
        muniNote.style.display = 'block';
        document.getElementById('loginForm').style.display = 'flex';
        document.getElementById('citizenRegisterForm').style.display = 'none';
        hint.textContent = currentLang === 'tr'
            ? 'Demo Belediye (Admin): admin@konya.bel.tr / Şifre: 123'
            : 'Demo Municipality (Admin): admin@konya.bel.tr / Password: 123';
    } else {
        subtabs.style.display = 'flex';
        muniNote.style.display = 'none';
        switchCitizenMode(citizenSubMode);
    }
};

window.switchCitizenMode = function (mode) {
    citizenSubMode = mode;
    document.getElementById('subLogin').classList.toggle('active', mode === 'login');
    document.getElementById('subRegister').classList.toggle('active', mode === 'register');
    document.getElementById('authFeedback').textContent = '';

    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('citizenRegisterForm');
    const hint = document.getElementById('demoAccountHint');

    if (mode === 'login') {
        loginForm.style.display = 'flex';
        regForm.style.display = 'none';
        hint.textContent = currentLang === 'tr'
            ? 'Demo Vatandaş: vatandas@ornek.com / Şifre: 123'
            : 'Demo Citizen: vatandas@ornek.com / Password: 123';
    } else {
        loginForm.style.display = 'none';
        regForm.style.display = 'flex';
    }
};

window.handleLogin = function (e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const fb = document.getElementById('authFeedback');

    if (modalRole === 'municipality') {
        const found = getMunicipalityUsers().find(u => u.email.toLowerCase() === email && u.password === password);
        if (!found) {
            fb.textContent = t('err_invalid_login');
            fb.className = 'status-feedback error';
            return;
        }
        currentUser = {
            role: 'municipality',
            isAdmin: Boolean(found.isAdmin),
            displayName: found.fullName,
            email: found.email
        };
    } else {
        const found = getCitizenUsers().find(u => u.email.toLowerCase() === email && u.password === password);
        if (!found) {
            fb.textContent = t('err_invalid_login');
            fb.className = 'status-feedback error';
            return;
        }
        currentUser = {
            role: 'citizen',
            displayName: `${found.firstName} ${found.lastName}`,
            email: found.email
        };
    }

    localStorage.setItem('aquawatch_current_user', JSON.stringify(currentUser));
    e.target.reset();
    closeAuthModal();
    updateAuthUI();
    if (typeof window.renderMap === 'function') window.renderMap();
};

window.handleCitizenRegister = function (e) {
    e.preventDefault();
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const tcNo = document.getElementById('regTcNo').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const fb = document.getElementById('authFeedback');

    if (!validateTurkishId(tcNo)) {
        fb.textContent = t('err_tc_invalid');
        fb.className = 'status-feedback error';
        return;
    }

    const citizens = getCitizenUsers();
    if (citizens.some(u => u.email.toLowerCase() === email)) {
        fb.textContent = t('err_email_exists');
        fb.className = 'status-feedback error';
        return;
    }

    const newUser = {
        id: 'cit-' + Date.now(),
        role: 'citizen',
        firstName,
        lastName,
        tcNo,
        email,
        phone,
        password
    };
    citizens.push(newUser);
    saveCitizenUsers(citizens);

    currentUser = {
        role: 'citizen',
        displayName: `${firstName} ${lastName}`,
        email
    };
    localStorage.setItem('aquawatch_current_user', JSON.stringify(currentUser));
    e.target.reset();
    closeAuthModal();
    updateAuthUI();
    if (typeof window.renderMap === 'function') window.renderMap();
};

window.addMunicipalityUserByAdmin = function (e) {
    e.preventDefault();
    if (!currentUser || currentUser.role !== 'municipality' || !currentUser.isAdmin) return;

    const fullName = document.getElementById('muniStaffName').value.trim();
    const unit = document.getElementById('muniStaffUnit').value.trim();
    const email = document.getElementById('muniStaffEmail').value.trim().toLowerCase();
    const password = document.getElementById('muniStaffPass').value;
    const fb = document.getElementById('adminStaffFeedback');

    const staff = getMunicipalityUsers();
    if (staff.some(u => u.email.toLowerCase() === email)) {
        fb.textContent = t('err_email_exists');
        fb.className = 'status-feedback error';
        return;
    }

    staff.push({
        id: 'muni-' + Date.now(),
        role: 'municipality',
        isAdmin: false,
        fullName,
        unit,
        email,
        password
    });
    saveMunicipalityUsers(staff);
    e.target.reset();
    fb.textContent = t('ok_muni_added');
    fb.className = 'status-feedback';
};

window.logoutUser = function () {
    currentUser = null;
    localStorage.removeItem('aquawatch_current_user');
    document.getElementById('suggestForm')?.classList.remove('visible');
    document.getElementById('reportForm')?.classList.remove('visible');
    updateAuthUI();
    if (typeof window.renderMap === 'function') window.renderMap();
};

function updateAuthUI() {
    const btnCitizen = document.getElementById('btnOpenCitizenAuth');
    const btnMuni = document.getElementById('btnOpenMunicipalityAuth');
    const sessionBox = document.getElementById('userSessionBox');
    const sessionLabel = document.getElementById('userSessionLabel');
    const muniPanel = document.getElementById('municipalityPanel');
    const adminSection = document.getElementById('adminStaffSection');
    const pendingRow = document.getElementById('pendingFilterRow');

    if (!btnCitizen || !btnMuni || !sessionBox) return;

    if (!currentUser) {
        btnCitizen.style.display = 'inline-flex';
        btnMuni.style.display = 'inline-flex';
        sessionBox.style.display = 'none';
        if (muniPanel) muniPanel.style.display = 'none';
        if (adminSection) adminSection.style.display = 'none';
        if (pendingRow) pendingRow.style.display = 'none';
    } else {
        btnCitizen.style.display = 'none';
        btnMuni.style.display = 'none';
        sessionBox.style.display = 'inline-flex';
        const roleTag = currentUser.role === 'municipality'
            ? (currentLang === 'tr' ? 'Belediye' : 'Municipality')
            : (currentLang === 'tr' ? 'Vatandaş' : 'Citizen');
        sessionLabel.textContent = `${currentUser.displayName} (${roleTag})`;

        const isMuni = currentUser.role === 'municipality';
        if (muniPanel) muniPanel.style.display = isMuni ? 'block' : 'none';
        if (pendingRow) pendingRow.style.display = isMuni ? 'grid' : 'none';
        if (adminSection) adminSection.style.display = (isMuni && currentUser.isAdmin) ? 'block' : 'none';
    }
}

// ==========================================
// 3. KONYA-WIDE DATASET
// ==========================================
const konyaLocations = [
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
    { name: "Ereğli Atatürk Parkı Su Noktası", district: "Ereğli", lat: 37.5120, lng: 34.0480, cat: "CleanUtility", st: "Active", app: true },
    { name: "Ereğli Ulu Camii Meydan Sebili", district: "Ereğli", lat: 37.5145, lng: 34.0510, cat: "Potable", st: "Active", app: true },
    { name: "Ereğli İvriz Kaya Anıtı Kaynak Suyu", district: "Ereğli", lat: 37.4090, lng: 34.1720, cat: "Potable", st: "Active", app: true },
    { name: "Ereğli İstasyon Parkı Çeşmesi", district: "Ereğli", lat: 37.5080, lng: 34.0410, cat: "Potable", st: "Maintenance", app: true },
    { name: "Karapınar Meke Gölü Seyir Çeşmesi", district: "Karapınar", lat: 37.6850, lng: 33.6380, cat: "Potable", st: "Active", app: true },
    { name: "Karapınar Merkez Park Sebili", district: "Karapınar", lat: 37.7160, lng: 33.5510, cat: "Potable", st: "Active", app: true },
    { name: "Karapınar Tarım Kullanım Suyu", district: "Karapınar", lat: 37.7240, lng: 33.5680, cat: "CleanUtility", st: "Active", app: true },
    { name: "Emirgazi Meydan Çeşmesi", district: "Emirgazi", lat: 37.9020, lng: 33.8380, cat: "Potable", st: "Active", app: true },
    { name: "Halkapınar Zanapa Kaynak Çeşmesi", district: "Halkapınar", lat: 37.4320, lng: 34.1880, cat: "Potable", st: "Active", app: true },
    // Pending Citizen Suggestions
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
    last_audit: loc.app ? `2026-12-0${(idx % 8) + 1}` : null
}));
const activityEvents = [];

// ==========================================
// 4. INTERACTIVE MAP VIEW (index.html)
// ==========================================
if (document.getElementById('map')) {
    const map = L.map('map', { zoomControl: true }).setView([38.05, 32.65], 8);

    const osmStandardLayer = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18
    });

    const esriSatelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
    });

    let basemapControl;
    window.updateBasemapControlLabels = function () {
        if (basemapControl) map.removeControl(basemapControl);
        const basemapLabels = currentLang === 'tr'
            ? {
                "Sokak Haritası": osmStandardLayer,
                "Uydu Görüntüsü": esriSatelliteLayer
            }
            : {
                "Street Map": osmStandardLayer,
                "Satellite View": esriSatelliteLayer
            };
        basemapControl = L.control.layers(basemapLabels, null, { position: 'topright' }).addTo(map);
    };
    osmStandardLayer.addTo(map);
    window.updateBasemapControlLabels();

    const markersCluster = L.markerClusterGroup({
        maxClusterRadius: 42,
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false
    }).addTo(map);

    const analysisLayer = L.layerGroup().addTo(map);
    const sourceMarkers = new Map();
    let interactionMode = null;
    let focusedSourceId = null;

    const initialActivity = [
        { sourceName: "Zafer Yaya Bölgesi Çeşmesi", type: "maintenance_alert", minutesAgo: 7, detailKey: "activity_detail_zafer" },
        { sourceName: "Cihanbeyli Yeniceoba Çeşmesi", type: "maintenance_alert", minutesAgo: 24, detailKey: "activity_detail_cihanbeyli" },
        { sourceName: "Mevlana Meydanı Sebili", type: "quality_verified", minutesAgo: 51 },
        { sourceName: "Beyşehir Göl Kenarı Sebili", type: "quality_verified", minutesAgo: 96 },
        { sourceName: "Aydınlıkevler Parkı Yeni Çeşme Önerisi", type: "citizen_request", minutesAgo: 143, detailKey: "activity_detail_request" }
    ];
    const initialActivityTime = Date.now();
    initialActivity.forEach(event => {
        const src = waterSources.find(source => source.name === event.sourceName);
        if (!src) throw new Error(`Activity source not found: ${event.sourceName}`);
        activityEvents.push({
            sourceId: src.id,
            type: event.type,
            status: !src.is_approved ? 'Pending' : src.status,
            createdAt: initialActivityTime - event.minutesAgo * 60 * 1000,
            detailKey: event.detailKey
        });
    });

    function recordActivity(src, type) {
        const latestTimestamp = activityEvents.reduce((latest, event) => Math.max(latest, event.createdAt), 0);
        activityEvents.push({
            sourceId: src.id,
            type,
            status: !src.is_approved ? 'Pending' : src.status,
            createdAt: Math.max(Date.now(), latestTimestamp + 1)
        });
        renderActivityFeed();
    }

    function renderActivityFeed() {
        const feed = document.getElementById('activityFeed');
        if (!feed) return;
        feed.replaceChildren();

        if (activityEvents.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'activity-empty';
            empty.textContent = t('activity_feed_empty');
            feed.appendChild(empty);
            return;
        }

        const eventLabels = {
            source_added: 'activity_source_added',
            source_approved: 'activity_source_approved',
            issue_reported: 'activity_issue_reported',
            maintenance_alert: 'activity_maintenance_alert',
            quality_verified: 'activity_quality_verified',
            citizen_request: 'activity_citizen_request'
        };
        const statusLabels = {
            Active: 'st_active',
            Maintenance: 'leg_maintenance',
            Pending: 'st_pending'
        };

        activityEvents
            .slice()
            .sort((a, b) => b.createdAt - a.createdAt)
            .forEach(event => {
                const src = waterSources.find(source => source.id === event.sourceId);
                if (!src) return;

                const item = document.createElement('button');
                item.type = 'button';
                item.className = 'activity-item';
                item.onclick = () => window.focusActivitySource(src.id);

                const header = document.createElement('span');
                header.className = 'activity-item-header';
                const eventLabel = document.createElement('span');
                eventLabel.className = 'activity-event-label';
                eventLabel.textContent = t(eventLabels[event.type]);
                const status = document.createElement('span');
                status.className = `activity-status activity-status--${event.status.toLowerCase()}`;
                status.textContent = t(statusLabels[event.status]);
                header.append(eventLabel, status);

                const name = document.createElement('span');
                name.className = 'activity-source-name';
                name.textContent = src.name;
                const summary = document.createElement('span');
                summary.className = 'activity-item-summary';
                if (event.type === 'quality_verified') {
                    summary.textContent = `${t('activity_detail_quality')}: pH ${src.ph} · ${src.ntu} NTU`;
                } else if (event.detailKey) {
                    summary.textContent = t(event.detailKey);
                }
                const details = document.createElement('span');
                details.className = 'activity-item-details';
                details.textContent = `${src.district} · ${new Date(event.createdAt).toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US')}`;

                item.append(header, name);
                if (summary.textContent) item.appendChild(summary);
                item.appendChild(details);
                feed.appendChild(item);
            });
    }

    function getMarkerIcon(src) {
        if (!src.is_approved) {
            return L.divIcon({
                className: '',
                html: `<div class="gis-marker gis-marker--pending" title="${t('leg_pending')}"><svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg></div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12],
                popupAnchor: [0, -12]
            });
        }
        if (src.status === 'Maintenance') {
            return L.divIcon({
                className: '',
                html: `<div class="gis-marker gis-marker--maintenance" title="${t('leg_maintenance')}"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M12 4L2 20h20L12 4zm0 5l5.5 9h-11L12 9z"/></svg></div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12],
                popupAnchor: [0, -12]
            });
        }
        if (src.category === 'Potable') {
            return L.divIcon({
                className: '',
                html: `<div class="gis-marker gis-marker--potable" title="${t('leg_potable')}"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg></div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12],
                popupAnchor: [0, -12]
            });
        }
        return L.divIcon({
            className: '',
            html: `<div class="gis-marker gis-marker--utility" title="${t('leg_utility')}"><svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="5"/></svg></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        });
    }

    function setFeedback(msg, isError = false) {
        const el = document.getElementById('toolStatus');
        if (!el) return;
        el.textContent = msg;
        el.classList.toggle('error', isError);
    }

    window.renderMap = function () {
        markersCluster.clearLayers();
        sourceMarkers.clear();
        const showPotable = document.getElementById('chkPotable').checked;
        const showUtility = document.getElementById('chkUtility').checked;
        const showMaint = document.getElementById('chkMaintenance').checked;
        const showPending = document.getElementById('chkPending').checked;
        const isMuni = currentUser && currentUser.role === 'municipality';

        let potableCount = 0;
        let utilityCount = 0;
        let maintCount = 0;
        let pendingCount = 0;

        const reportSelect = document.getElementById('reportSourceSelect');
        reportSelect.innerHTML = '';

        waterSources.forEach(src => {
            if (!src.is_approved) {
                pendingCount++;
            } else {
                if (src.status === 'Maintenance') maintCount++;
                if (src.category === 'Potable') potableCount++;
                else utilityCount++;

                const opt = document.createElement('option');
                opt.value = src.id;
                opt.textContent = `${src.name} (${src.district})`;
                reportSelect.appendChild(opt);
            }

            const isFocused = src.id === focusedSourceId;
            if (!isFocused && !src.is_approved && (!isMuni || !showPending)) return;
            if (!isFocused && src.is_approved && src.status === 'Maintenance' && !showMaint) return;
            if (!isFocused && src.is_approved && src.status === 'Active' && src.category === 'Potable' && !showPotable) return;
            if (!isFocused && src.is_approved && src.status === 'Active' && src.category === 'CleanUtility' && !showUtility) return;

            const catLabel = src.category === 'Potable' ? t('leg_potable') : t('leg_utility');
            const stLabel = !src.is_approved ? t('st_pending') : (src.status === 'Active' ? t('st_active') : t('leg_maintenance'));
            const qualityText = src.ph ? `pH ${src.ph} · ${src.ntu} NTU` : '—';
            const auditText = src.last_audit || '—';

            const popupHtml = `
                <div class="popup-header">${src.name}</div>
                <table class="popup-table">
                    <tr><th>${t('pop_district')}</th><td>${src.district}</td></tr>
                    <tr><th>${t('pop_category')}</th><td>${catLabel}</td></tr>
                    <tr><th>${t('pop_status')}</th><td>${stLabel}</td></tr>
                    <tr><th>${t('pop_quality')}</th><td>${qualityText}</td></tr>
                    <tr><th>${t('pop_audit')}</th><td>${auditText}</td></tr>
                </table>
            `;

            const marker = L.marker([src.lat, src.lng], { icon: getMarkerIcon(src) }).bindPopup(popupHtml);
            marker.on('click', () => map.flyTo([src.lat, src.lng], 17));
            markersCluster.addLayer(marker);
            sourceMarkers.set(src.id, marker);
        });

        document.getElementById('countPotable').textContent = potableCount;
        document.getElementById('countUtility').textContent = utilityCount;
        document.getElementById('countMaintenance').textContent = maintCount;
        document.getElementById('countPending').textContent = pendingCount;

        const totalCount = waterSources.length;
        const summaryEl = document.getElementById('summaryLine');
        if (summaryEl) {
            summaryEl.textContent = currentLang === 'tr'
                ? `Toplam ${totalCount} kaynak · ${pendingCount} onay bekliyor`
                : `Total ${totalCount} sources · ${pendingCount} pending review`;
        }

        renderMunicipalityQueue();
        renderActivityFeed();
    };

    window.focusActivitySource = function (sourceId) {
        const src = waterSources.find(source => source.id === sourceId);
        if (!src) return;

        let marker = sourceMarkers.get(src.id);
        if (!marker) {
            focusedSourceId = src.id;
            window.renderMap();
            focusedSourceId = null;
            marker = sourceMarkers.get(src.id);
        }
        if (!marker) return;

        markersCluster.zoomToShowLayer(marker, () => {
            map.flyTo([src.lat, src.lng], 17);
            marker.openPopup();
        });
    };

    window.toggleMapLegend = function () {
        const legend = document.getElementById('mapLegend');
        const button = document.getElementById('mapLegendToggle');
        const collapsed = legend.classList.toggle('is-collapsed');
        button.setAttribute('aria-expanded', String(!collapsed));
        document.getElementById('mapLegendIcon').textContent = collapsed ? '+' : '−';
    };
    L.DomEvent.disableClickPropagation(document.getElementById('mapLegend'));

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

    function renderMunicipalityQueue() {
        const container = document.getElementById('pendingList');
        if (!container) return;
        const pending = waterSources.filter(s => !s.is_approved);
        if (pending.length === 0) {
            container.innerHTML = `<div class="empty-state">${t('queue_empty')}</div>`;
            return;
        }
        container.innerHTML = pending.map(s => `
            <div class="queue-item">
                <div class="queue-item-title">${s.name}</div>
                <div class="queue-item-meta">${s.district} · ${s.category === 'Potable' ? t('leg_potable') : t('leg_utility')} · ${s.lat.toFixed(4)}, ${s.lng.toFixed(4)}</div>
                <div class="queue-actions">
                    <button type="button" class="btn-primary" onclick="approveSource(${s.id})">${t('btn_approve')}</button>
                    <button type="button" class="btn-danger-outline" onclick="rejectSource(${s.id})">${t('btn_reject')}</button>
                </div>
            </div>
        `).join('');
    }

    window.approveSource = function (id) {
        if (!currentUser || currentUser.role !== 'municipality') return;
        const src = waterSources.find(s => s.id === id);
        if (src) {
            src.is_approved = true;
            src.status = 'Active';
            src.ph = '7.2';
            src.ntu = '0.4';
            src.last_audit = '2026-12-11';
            recordActivity(src, 'source_approved');
            renderMap();
        }
    };

    window.rejectSource = function (id) {
        if (!currentUser || currentUser.role !== 'municipality') return;
        waterSources = waterSources.filter(s => s.id !== id);
        renderMap();
    };

    window.handleProtectedForm = function (formId) {
        if (!currentUser) {
            setFeedback(t('msg_login_required'), true);
            openAuthModal('citizen');
            return;
        }
        toggleForm(formId);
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
                setFeedback(t('msg_pick_suggest'));
            } else {
                interactionMode = null;
                setFeedback('');
            }
        } else {
            interactionMode = null;
            setFeedback('');
        }
    };

    window.activateNearestTool = function () {
        interactionMode = 'nearest';
        setFeedback(t('msg_pick_nearest'));
    };

    map.on('click', function (e) {
        const { lat, lng } = e.latlng;

        if (interactionMode === 'suggest') {
            document.getElementById('newSourceCoords').value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
            setFeedback(t('msg_coords_ok'));
        } else if (interactionMode === 'nearest') {
            analysisLayer.clearLayers();
            const activePotable = waterSources.filter(s => s.is_approved && s.status === 'Active' && s.category === 'Potable');
            if (activePotable.length === 0) return;

            const userPt = turf.point([lng, lat]);
            const pts = turf.featureCollection(activePotable.map(s => turf.point([s.lng, s.lat], s)));
            const nearest = turf.nearestPoint(userPt, pts);
            const distKm = turf.distance(userPt, nearest, { units: 'kilometers' });

            L.circleMarker([lat, lng], {
                radius: 6,
                color: '#0f5268',
                fillColor: '#0f5268',
                fillOpacity: 1
            }).addTo(analysisLayer);

            L.polyline([[lat, lng], [nearest.properties.lat, nearest.properties.lng]], {
                color: '#0f5268',
                weight: 2.5,
                dashArray: '5 5'
            }).addTo(analysisLayer);

            const distLabel = distKm < 1 ? `${(distKm * 1000).toFixed(0)} m` : `${distKm.toFixed(2)} km`;
            setFeedback(`${t('msg_nearest_res')} ${nearest.properties.name} (${distLabel})`);
            interactionMode = null;
        }
    });

    window.submitNewSource = function (e) {
        e.preventDefault();
        if (!currentUser) {
            openAuthModal('citizen');
            return;
        }
        const coords = document.getElementById('newSourceCoords').value.split(',').map(Number);
        if (coords.length !== 2 || isNaN(coords[0])) {
            setFeedback(t('msg_coords_err'), true);
            return;
        }

        const isMuni = currentUser.role === 'municipality';
        const source = {
            id: Date.now(),
            name: document.getElementById('newSourceName').value,
            district: document.getElementById('newSourceDistrict').value,
            category: document.getElementById('newSourceCategory').value,
            status: isMuni ? 'Active' : 'Pending',
            is_approved: isMuni,
            lat: coords[0],
            lng: coords[1],
            ph: isMuni ? '7.2' : null,
            ntu: isMuni ? '0.4' : null,
            last_audit: isMuni ? '2026-12-11' : null
        };
        waterSources.push(source);
        recordActivity(source, 'source_added');

        e.target.reset();
        document.getElementById('suggestForm').classList.remove('visible');
        interactionMode = null;
        setFeedback(t('msg_suggest_ok'));
        renderMap();
    };

    window.submitIssueReport = function (e) {
        e.preventDefault();
        if (!currentUser) {
            openAuthModal('citizen');
            return;
        }
        const sourceId = Number(document.getElementById('reportSourceSelect').value);
        const src = waterSources.find(s => s.id === sourceId);
        if (src) {
            src.status = 'Maintenance';
            recordActivity(src, 'issue_reported');
            renderMap();
        }
        e.target.reset();
        document.getElementById('reportForm').classList.remove('visible');
        setFeedback(t('msg_report_ok'));
    };

    window.toggleBottomSheet = function () {
        const panel = document.getElementById('sidePanel');
        const btn = panel.querySelector('.sheet-handle');
        const icon = document.getElementById('sheetToggleIcon');
        const collapsed = panel.classList.toggle('sheet-collapsed');
        btn.setAttribute('aria-expanded', String(!collapsed));
        icon.textContent = collapsed ? '▴' : '▾';
    };

    updateAuthUI();
    applyLanguage();
}

// ==========================================
// 5. DIRECTORY VIEW (su_kaynaklari.html)
// ==========================================
if (document.getElementById('directoryTableBody')) {
    window.filterDirectory = function () {
        const q = document.getElementById('searchInput').value.toLowerCase();
        const cat = document.getElementById('categoryFilter').value;
        const st = document.getElementById('statusFilter').value;

        const filtered = waterSources.filter(s => {
            if (!s.is_approved) return false;
            const matchesText = s.name.toLowerCase().includes(q) || s.district.toLowerCase().includes(q);
            const matchesCat = (cat === 'ALL') || (s.category === cat);
            const matchesSt = (st === 'ALL') || (s.status === st);
            return matchesText && matchesCat && matchesSt;
        });

        const tbody = document.getElementById('directoryTableBody');
        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);">${t('dir_empty')}</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(s => {
            const catLabel = s.category === 'Potable' ? t('leg_potable') : t('leg_utility');
            const stColor = s.status === 'Active' ? 'var(--status-utility)' : 'var(--status-maintenance)';
            const stLabel = s.status === 'Active' ? t('st_active') : t('leg_maintenance');
            return `
                <tr>
                    <td>#${s.id}</td>
                    <td><strong>${s.name}</strong></td>
                    <td>${s.district}</td>
                    <td>${catLabel}</td>
                    <td><span class="status-dot" style="background:${stColor};"></span>${stLabel}</td>
                    <td>pH ${s.ph} · ${s.ntu} NTU</td>
                    <td>${s.lat.toFixed(4)}, ${s.lng.toFixed(4)}</td>
                    <td>${s.last_audit || '—'}</td>
                </tr>
            `;
        }).join('');
    };

    applyLanguage();
}
