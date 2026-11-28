/* ==========================================================================
   BUSINESS SETTINGS  (edit these if your details change)
   ========================================================================== */
const BUSINESS = {
    phone: '+254114445777',          // dial format: no spaces or dashes
    phoneDisplay: '+254 114 445 777',
    whatsapp: '254114445777',        // international format, no + sign
    email: 'antomwas821@gmail.com'   // where form submissions are delivered
};

/* ==========================================================================
   MESSAGING HELPERS
   ========================================================================== */
async function sendToEmail(formData, subject) {
    formData.append('_subject', subject);
    formData.append('_template', 'table');

    const res = await fetch(`https://formsubmit.co/ajax/${BUSINESS.email}`, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: formData
    });

    let data = {};
    try { data = await res.json(); } catch (e) { /* non-JSON response */ }

    if (!res.ok || String(data.success) !== 'true') {
        throw new Error(data.message || 'Send failed');
    }
    return data;
}

function openWhatsApp(text) {
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

function showStatus(elId, type, message) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.className = 'form-status ' + type;
    el.textContent = message;
}

/* ==========================================================================
   DATA
   ========================================================================== */
const propertiesData = [
    { id: 1, title: "Home Starter Solar Kit", location: "Homes across Nakuru, Kenya", price: "From KSh 85,000", rawPrice: 85000, type: "Home", beds: "1.5 kW", baths: "2.5 kWh", sqft: "Panels + battery", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800", tag: "Popular", likes: 442, userLiked: false, description: "A practical entry-level solar package for lighting, phone charging, television and other essential low-power appliances. Final sizing depends on your daily energy use and site assessment." },
    { id: 2, title: "Family Home Solar System", location: "Residential solar · Kenya", price: "Request a quote", rawPrice: 185000, type: "Home", beds: "3 kW", baths: "5 kWh", sqft: "Hybrid inverter", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800", tag: "Best for Homes", likes: 589, userLiked: false, description: "A configurable hybrid solar system designed to support everyday household loads and provide backup during grid interruptions. We assess appliances and usage before recommending capacity." },
    { id: 3, title: "Business Solar Solution", location: "Shops & offices · Kenya", price: "Custom quotation", rawPrice: 420000, type: "Business", beds: "5 kW+", baths: "Scalable storage", sqft: "Commercial setup", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800", tag: "For Business", likes: 350, userLiked: false, description: "Scalable solar power for shops, offices and small enterprises. We review your load profile and operating hours to design a system that can reduce grid dependence." },
    { id: 4, title: "Solar Water Pumping", location: "Farms & rural properties · Kenya", price: "Request a quote", rawPrice: 260000, type: "Farm", beds: "Pump sized to site", baths: "Solar powered", sqft: "Water pumping", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800", tag: "For Farms", likes: 198, userLiked: false, description: "Solar water pumping solutions for irrigation, livestock and domestic water supply. Pump selection depends on water source, lift height, flow requirements and sunlight conditions." },
    { id: 5, title: "Solar Backup & Battery Upgrade", location: "Homes and businesses · Kenya", price: "Custom quotation", rawPrice: 145000, type: "Home", beds: "Expandable", baths: "Battery storage", sqft: "Backup power", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800", tag: "Backup Power", likes: 311, userLiked: false, description: "Add battery storage or upgrade an existing solar installation for improved backup. We check inverter compatibility and energy requirements before recommending equipment." },
    { id: 6, title: "Solar Hot Water System", location: "Residential & hospitality · Kenya", price: "Request a quote", rawPrice: 95000, type: "Home", beds: "Multiple sizes", baths: "Hot water", sqft: "Water heating", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800", tag: "Energy Saving", likes: 489, userLiked: false, description: "Solar water heating options for households, guest houses and hospitality facilities. System size is selected according to the number of users and hot-water demand." },
    { id: 7, title: "Large Hybrid Solar System", location: "Large homes & institutions · Kenya", price: "Custom quotation", rawPrice: 650000, type: "Business", beds: "8 kW+", baths: "Expandable storage", sqft: "Hybrid power", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800", tag: "High Capacity", likes: 226, userLiked: false, description: "A larger hybrid solar solution for high-demand homes, institutions and facilities. We design around measured loads, backup expectations and available installation space." },
    { id: 8, title: "Off-Grid Solar Package", location: "Remote locations · Kenya", price: "Custom quotation", rawPrice: 330000, type: "Farm", beds: "Site specific", baths: "Battery storage", sqft: "Off-grid solution", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800", tag: "Off-Grid", likes: 515, userLiked: false, description: "An off-grid solar system for locations with limited or no utility connection. Panel, inverter and battery capacity are determined through a detailed energy assessment." }
];

const agentsData = [
    { id: 1, name: "Solar Design Team", role: "System Design & Energy Assessment", email: "antomwas821@gmail.com", phone: "+254 114 445 777", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600", bio: "Our design team reviews your electricity use, appliances, site conditions and backup needs to recommend a solar system that is practical for your home or business." },
    { id: 2, name: "Installation Team", role: "Solar Installation Technicians", email: "antomwas821@gmail.com", phone: "+254 114 445 777", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600", bio: "Our installation technicians focus on safe mounting, neat wiring, equipment setup and commissioning. Installation requirements are confirmed during the site assessment." },
    { id: 3, name: "Customer Support", role: "After-Sales Service", email: "antomwas821@gmail.com", phone: "+254 114 445 777", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=600", bio: "We help customers understand system operation, routine care and support options after installation." },
    { id: 4, name: "Solar Consultation Desk", role: "Customer Consultation", email: "antomwas821@gmail.com", phone: "+254 114 445 777", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600", bio: "Talk to our team about your energy needs, budget and installation location. We will help arrange the next steps for a tailored quotation." }
];

/* ==========================================================================
   STATE
   ========================================================================== */
let currentSlideIndex = 0;
let isMenuLocked = false;
let currentRotation = 0;
let currentZoom = 1;
let isDragging = false;
let startX = 0;
let activePropertyRawPrice = 0;
let sliderTimer = null;

/* ==========================================================================
   LIKES
   ========================================================================== */
function getTotalLikes() {
    return propertiesData.reduce((acc, curr) => acc + curr.likes, 3000);
}

function updateLikesDisplay() {
    const countEl = document.getElementById('headerLikesCount');
    const aboutEl = document.getElementById('aboutLikesCounter');
    const total = getTotalLikes().toLocaleString();
    if (countEl) countEl.innerText = total;
    if (aboutEl) aboutEl.innerText = total + "+";
}

function refreshPropertyGrids() {
    renderProperties('featured-page-grid', propertiesData.slice(0, 6));
    filterCatalog();
}

function togglePropertyLike(id, event) {
    if (event) event.stopPropagation();
    const property = propertiesData.find(p => p.id === id);
    if (!property) return;

    property.userLiked = !property.userLiked;
    property.likes += property.userLiked ? 1 : -1;

    // Update the like button on the detail page in place (if it is open)
    const detailBtn = document.getElementById('detail-like-btn');
    if (detailBtn && Number(detailBtn.dataset.id) === id) {
        detailBtn.classList.toggle('liked', property.userLiked);
        detailBtn.innerHTML = `<i class="fa-solid fa-heart"></i> ${property.likes} Likes`;
    }

    updateLikesDisplay();
    refreshPropertyGrids();
}

function boostGoalLikes() {
    propertiesData[0].likes += 25;
    updateLikesDisplay();
    refreshPropertyGrids();
    alert("💖 Thank you! Community likes have reached a new milestone.");
}

/* ==========================================================================
   HERO SLIDER
   ========================================================================== */
function updateSlideState() {
    const slides = document.querySelectorAll('.hero-slide');
    const contents = document.querySelectorAll('.hero-content-wrapper');
    const dots = document.querySelectorAll('.slider-dot');
    if (slides.length === 0) return;

    slides.forEach((slide, idx) => slide.classList.toggle('active', idx === currentSlideIndex));
    contents.forEach((content, idx) => content.classList.toggle('active-slide-content', idx === currentSlideIndex));
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentSlideIndex));
}

function nextSlide() {
    const total = document.querySelectorAll('.hero-slide').length;
    currentSlideIndex = (currentSlideIndex + 1) % total;
    updateSlideState();
}

function prevSlide() {
    const total = document.querySelectorAll('.hero-slide').length;
    currentSlideIndex = (currentSlideIndex - 1 + total) % total;
    updateSlideState();
}

function currentSlide(n) {
    currentSlideIndex = n;
    updateSlideState();
}

/* ==========================================================================
   NAVIGATION
   ========================================================================== */
function toggleMobileMenu() {
    const menu = document.getElementById('menuBarDropdown');
    if (menu) menu.classList.toggle('show');
}

function handleLogoClick() {
    const menu = document.getElementById('menuBarDropdown');
    if (isMenuLocked) {
        isMenuLocked = false;
        menu.classList.remove('show');
        switchView('home');
    } else {
        isMenuLocked = true;
        menu.classList.add('show');
    }
}

function closeMenuBar() {
    if (!isMenuLocked) {
        const menu = document.getElementById('menuBarDropdown');
        if (menu) menu.classList.remove('show');
    }
}

window.addEventListener('click', function (e) {
    const container = document.getElementById('brandContainer');
    if (container && !container.contains(e.target) && !isMenuLocked) {
        closeMenuBar();
    }
});

function switchView(viewName) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active-view'));
    document.querySelectorAll('.nav-links a').forEach(el => el.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewName}`);
    const targetNav = document.getElementById(`nav-${viewName}`);

    if (targetView) targetView.classList.add('active-view');
    if (targetNav) targetNav.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!isMenuLocked) closeMenuBar();
}

/* ==========================================================================
   IMAGE VIEWER MODAL
   ========================================================================== */
function openRotationModal(id, event) {
    if (event) event.stopPropagation();
    const property = propertiesData.find(p => p.id === id);
    if (!property) return;

    document.getElementById('rotationModalTitle').innerText = property.title;
    document.getElementById('rotationModalLocation').innerHTML =
        `<i class="fa-solid fa-location-dot"></i> ${property.location} (${property.price})`;
    document.getElementById('rotationModalTag').innerText = property.tag;
    document.getElementById('rotationModalImg').src = property.image;

    document.getElementById('modalViewDetailsBtn').onclick = function () {
        closeRotationModal();
        openPropertyDetail(property.id);
    };

    resetImageView();
    document.getElementById('rotationModal').classList.add('active');
}

function closeRotationModal() {
    document.getElementById('rotationModal').classList.remove('active');
}

function updateImageViewTransform() {
    const img = document.getElementById('rotationModalImg');
    if (img) img.style.transform = `rotate(${currentRotation}deg) scale(${currentZoom})`;
}

function rotateImage(deg) { currentRotation += deg; updateImageViewTransform(); }

function zoomImage(amount) {
    currentZoom = Math.max(1, Math.min(3, currentZoom + amount));
    updateImageViewTransform();
}

function resetImageView() {
    currentRotation = 0;
    currentZoom = 1;
    updateImageViewTransform();
}

const stage = document.getElementById('viewerStage');
if (stage) {
    stage.addEventListener('mousedown', (e) => { isDragging = true; startX = e.clientX; e.preventDefault(); });
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startX;
        if (Math.abs(deltaX) > 5) {
            currentRotation += deltaX > 0 ? 2 : -2;
            startX = e.clientX;
            updateImageViewTransform();
        }
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
}

/* ==========================================================================
   MORTGAGE CALCULATOR & CURRENCY
   ========================================================================== */
function updateMortgageCalc() {
    const downEl = document.getElementById('calc-down');
    const rateEl = document.getElementById('calc-rate');
    const termEl = document.getElementById('calc-term');
    if (!downEl || !rateEl || !termEl) return;

    const downPaymentPercent = Math.min(100, Math.max(0, parseFloat(downEl.value) || 0));
    const interestRate = Math.max(0, parseFloat(rateEl.value) || 0);
    const loanTermYears = parseInt(termEl.value, 10) || 30;

    const loanAmount = activePropertyRawPrice * (1 - downPaymentPercent / 100);
    const monthlyRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTermYears * 12;

    let monthlyPayment;
    if (monthlyRate > 0) {
        const factor = Math.pow(1 + monthlyRate, numberOfPayments);
        monthlyPayment = loanAmount * (monthlyRate * factor) / (factor - 1);
    } else {
        monthlyPayment = loanAmount / numberOfPayments;
    }

    const paymentEl = document.getElementById('calc-monthly-result');
    if (paymentEl) paymentEl.innerText = "$" + Math.round(monthlyPayment).toLocaleString() + " / mo";
}

function changeCurrency(selectEl) {
    const priceEl = document.getElementById('detail-converted-price');
    if (!priceEl) return;

    let rate = 1, symbol = "$";
    if (selectEl.value === 'EUR') { rate = 0.92; symbol = "€"; }
    else if (selectEl.value === 'GBP') { rate = 0.79; symbol = "£"; }
    else if (selectEl.value === 'KES') { rate = 129; symbol = "KSh "; }

    priceEl.innerText = symbol + Math.round(activePropertyRawPrice * rate).toLocaleString();
}

/* ==========================================================================
   DETAIL PAGES
   ========================================================================== */
function openPropertyDetail(id) {
    const property = propertiesData.find(p => p.id === id);
    if (!property) return;
    activePropertyRawPrice = property.rawPrice;

    const container = document.getElementById('property-detail-container');
    container.innerHTML = `
        <button onclick="switchView('properties')" class="detail-back-btn"><i class="fa-solid fa-arrow-left"></i> Back to Properties</button>
        <div class="detail-grid">
            <div>
                <img src="${property.image}" alt="${property.title}" onclick="openRotationModal(${property.id})" style="width:100%; height:420px; object-fit:cover; border-radius:14px; box-shadow:var(--shadow-md); cursor:pointer;" title="Click to open 3D Rotation Viewer">
                <p style="text-align: center; font-size: 12px; color: var(--text-muted); margin-top: 8px;"><i class="fa-solid fa-expand"></i> Click image to launch interactive 3D rotation view</p>
                <div style="background:var(--bg-light); padding:25px; border-radius:14px; margin-top:20px; border:1px solid var(--border);">
                    <h3 style="font-size:20px; margin-bottom:15px;"><i class="fa-solid fa-calculator" style="color:var(--accent);"></i> Asset &amp; Mortgage Estimator</h3>
                    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; margin-bottom:15px;">
                        <div class="form-group" style="margin:0;">
                            <label>Down Payment (%)</label>
                            <input type="number" id="calc-down" value="20" min="0" max="100" oninput="updateMortgageCalc()">
                        </div>
                        <div class="form-group" style="margin:0;">
                            <label>Interest Rate (%)</label>
                            <input type="number" step="0.1" id="calc-rate" value="6.5" min="0" oninput="updateMortgageCalc()">
                        </div>
                        <div class="form-group" style="margin:0;">
                            <label>Term (years)</label>
                            <select id="calc-term" onchange="updateMortgageCalc()">
                                <option value="10">10</option>
                                <option value="15">15</option>
                                <option value="20">20</option>
                                <option value="30" selected>30</option>
                            </select>
                        </div>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; background:white; padding:15px; border-radius:8px; border:1px solid var(--border);">
                        <span style="font-weight:600; font-size:14px;">Est. Monthly Payment:</span>
                        <strong id="calc-monthly-result" style="color:var(--accent); font-size:20px;">--</strong>
                    </div>
                </div>
            </div>

            <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:10px;">
                    <span class="slide-badge" style="margin-bottom:0;">${property.tag}</span>
                    <div style="display:flex; gap:10px; align-items:center;">
                        <select onchange="changeCurrency(this)" style="padding:4px 8px; border-radius:6px; border:1px solid var(--border); font-size:12px;">
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                            <option value="KES">KES (KSh)</option>
                        </select>
                        <button id="detail-like-btn" data-id="${property.id}" onclick="togglePropertyLike(${property.id})" class="property-like-badge ${property.userLiked ? 'liked' : ''}" style="position:relative; top:0; right:0;">
                            <i class="fa-solid fa-heart"></i> ${property.likes} Likes
                        </button>
                    </div>
                </div>
                <h1 style="font-size:32px; margin-bottom:10px;">${property.title}</h1>
                <p style="color:var(--text-muted); margin-bottom:15px;"><i class="fa-solid fa-location-dot"></i> ${property.location}</p>
                <h2 id="detail-converted-price" style="color:var(--accent); font-size:28px; margin-bottom:20px;">${property.price}</h2>
                <div style="display:flex; gap:20px; margin-bottom:25px; font-weight:600; color:var(--text-muted); font-size:15px; border-top:1px solid var(--border); border-bottom:1px solid var(--border); padding:15px 0; flex-wrap:wrap;">
                    <span><i class="fa-solid fa-solar-panel"></i> ${property.beds} Panel Capacity</span>
                    <span><i class="fa-solid fa-battery-full"></i> ${property.baths} Battery / Storage</span>
                    <span><i class="fa-solid fa-ruler-combined"></i> ${property.sqft}</span>
                </div>
                <p style="color:var(--text-main); margin-bottom:30px; line-height:1.7;">${property.description}</p>
                <div style="display:flex; gap:12px; flex-wrap:wrap;">
                    <button class="slide-action-btn" onclick="openVipModal()">Request Private Viewing <i class="fa-solid fa-arrow-right"></i></button>
                    <a href="tel:${BUSINESS.phone}" class="call-btn"><i class="fa-solid fa-phone"></i> Call</a>
                    <a href="#" class="call-btn whatsapp" onclick="openWhatsApp('Hello SunPeak Solar, I am interested in ${property.title.replace(/'/g, "\\'")} (${property.location}, ${property.price}).'); return false;"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
                </div>
            </div>
        </div>
    `;
    updateMortgageCalc();
    switchView('property-detail');
}

function openAgentDetail(id) {
    const agent = agentsData.find(a => a.id === id);
    if (!agent) return;

    const container = document.getElementById('agent-detail-container');
    container.innerHTML = `
        <button onclick="switchView('agents')" class="detail-back-btn"><i class="fa-solid fa-arrow-left"></i> Back to Agents</button>
        <div class="detail-grid agent">
            <div>
                <img src="${agent.image}" alt="${agent.name}" style="width:100%; height:450px; object-fit:cover; border-radius:14px; box-shadow:var(--shadow-md);">
            </div>
            <div>
                <h1 style="font-size:34px; margin-bottom:6px;">${agent.name}</h1>
                <p style="color:var(--accent); font-weight:700; text-transform:uppercase; font-size:14px; margin-bottom:20px;">${agent.role}</p>
                <p style="color:var(--text-muted); margin-bottom:20px; line-height:1.7;">${agent.bio}</p>
                <div style="margin-bottom:25px; display:flex; flex-direction:column; gap:10px;">
                    <p><strong><i class="fa-solid fa-envelope" style="color:var(--accent); margin-right:8px;"></i> Email:</strong> <a href="mailto:${agent.email}" style="color:var(--accent); text-decoration:underline;">${agent.email}</a></p>
                    <p><strong><i class="fa-solid fa-phone" style="color:var(--accent); margin-right:8px;"></i> Direct Phone:</strong> <a href="tel:${agent.phone.replace(/[^+\d]/g, '')}" style="color:var(--accent); text-decoration:underline;">${agent.phone}</a></p>
                </div>
                <button class="slide-action-btn" onclick="openVipModal()">Schedule Consultation with ${agent.name.split(' ')[0]} <i class="fa-solid fa-arrow-right"></i></button>
            </div>
        </div>
    `;
    switchView('agent-detail');
}

/* ==========================================================================
   RENDERERS
   ========================================================================== */
function renderProperties(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 40px; color:var(--text-muted);">No properties matching your specific criteria found.</p>`;
        return;
    }

    container.innerHTML = items.map(p => `
        <div class="property-card" onclick="openPropertyDetail(${p.id})">
            <div class="property-img-wrapper">
                <span class="property-tag">${p.tag}</span>
                <button onclick="togglePropertyLike(${p.id}, event)" class="property-like-badge ${p.userLiked ? 'liked' : ''}" title="Like this property">
                    <i class="fa-solid fa-heart"></i> ${p.likes}
                </button>
                <img src="${p.image}" alt="${p.title}">
                <div class="property-price">${p.price}</div>
            </div>
            <div class="property-body">
                <div>
                    <h3 class="property-title">${p.title}</h3>
                    <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${p.location}</p>
                </div>
                <div class="property-features">
                    <span><i class="fa-solid fa-solar-panel"></i> ${p.beds} Panel Capacity</span>
                    <span><i class="fa-solid fa-battery-full"></i> ${p.baths} Storage</span>
                    <span><i class="fa-solid fa-ruler-combined"></i> ${p.sqft}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderAgents() {
    const container = document.getElementById('agents-grid');
    if (!container) return;

    container.innerHTML = agentsData.map(a => `
        <div class="agent-card" onclick="openAgentDetail(${a.id})">
            <img src="${a.image}" alt="${a.name}" class="agent-img">
            <div class="agent-info">
                <h3 class="agent-name">${a.name}</h3>
                <p class="agent-role">${a.role}</p>
                <div class="agent-socials">
                    <a href="https://linkedin.com" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Twitter"><i class="fa-brands fa-twitter"></i></a>
                    <a href="mailto:${a.email}" onclick="event.stopPropagation()" title="Send Email"><i class="fa-solid fa-envelope"></i></a>
                </div>
            </div>
        </div>
    `).join('');
}

function filterCatalog() {
    const searchInput = document.getElementById('property-filter-input');
    const typeSelect = document.getElementById('property-type-filter');
    const sortSelect = document.getElementById('property-sort-select');

    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const typeFilter = typeSelect ? typeSelect.value : 'all';
    const sortOption = sortSelect ? sortSelect.value : 'default';

    const filtered = propertiesData.filter(p => {
        const matchesQuery = p.title.toLowerCase().includes(query) || p.location.toLowerCase().includes(query);
        const matchesType = (typeFilter === 'all' || p.type === typeFilter);
        return matchesQuery && matchesType;
    });

    if (sortOption === 'price-asc') filtered.sort((a, b) => a.rawPrice - b.rawPrice);
    else if (sortOption === 'price-desc') filtered.sort((a, b) => b.rawPrice - a.rawPrice);
    else if (sortOption === 'likes') filtered.sort((a, b) => b.likes - a.likes);

    renderProperties('all-properties-grid', filtered);
}

/* ==========================================================================
   VIP CALLBACK (call + WhatsApp + email notification)
   ========================================================================== */
function openVipModal() {
    document.getElementById('vipFormWrap').style.display = 'block';
    document.getElementById('vipSuccess').style.display = 'none';
    document.getElementById('vipModal').classList.add('active');
}

function closeVipModal() {
    document.getElementById('vipModal').classList.remove('active');
}

async function handleVipSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    btn.innerText = 'Processing...';
    btn.disabled = true;

    const name = form.elements['client_name'].value.trim();
    const phone = form.elements['client_phone'].value.trim();
    const range = form.elements['solar_application'].value;

    try {
        await sendToEmail(new FormData(form), 'New Solar Consultation Request');
    } catch (err) {
        // Email failed: the client can still reach you instantly via the Call / WhatsApp buttons below.
        console.warn('VIP email failed, falling back to call/WhatsApp only:', err);
    }

    document.getElementById('vipPhoneEcho').innerText = phone;
    document.getElementById('vipWhatsAppNow').href =
        `https://wa.me/${BUSINESS.whatsapp}?text=` +
        encodeURIComponent(`Solar consultation request from ${name} (${phone}), budget ${range}. Please call me.`);

    document.getElementById('vipFormWrap').style.display = 'none';
    document.getElementById('vipSuccess').style.display = 'block';

    form.reset();
    btn.innerText = 'Request Consultation';
    btn.disabled = false;
}


/* ==========================================================================
   CONTACT FORM (Gmail + WhatsApp)
   ========================================================================== */

function contactViaWhatsApp() {
    const form = document.getElementById('contactForm');
    const name = form.elements['name'].value.trim() || 'a prospective client';
    const msg = form.elements['message'].value.trim() || 'I would like to enquire about a property.';

    openWhatsApp(`Hello SunPeak Solar, I'm ${name}. ${msg}`);
}

async function handleContactSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');

    const originalText = btn.innerText;

    btn.innerText = 'Opening Gmail...';
    btn.disabled = true;

    try {
        const formData = new FormData(form);

        const name = formData.get('name') || '';
        const email = formData.get('email') || '';
        const phone = formData.get('phone') || '';
        const message = formData.get('message') || '';

        const subject = 'New Website Enquiry - SunPeak Solar';

        const body = `
NEW PRIMENEST REALTY ENQUIRY

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
`;

        const gmailURL =
            'https://mail.google.com/mail/?view=cm&fs=1' +
            '&to=' + encodeURIComponent('antomwas821@gmail.com') +
            '&su=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);

        window.open(gmailURL, '_blank');

        showStatus(
            'contactStatus',
            'success',
            'Gmail has opened with your enquiry prepared. Please click SEND in Gmail to complete delivery.'
        );

    } catch (err) {
        console.error('Gmail error:', err);

        showStatus(
            'contactStatus',
            'error',
            'Could not open Gmail. Please try again.'
        );

    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

/* ==========================================================================
   NEWSLETTER
   ========================================================================== */
async function handleNewsletterSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button');
    btn.disabled = true;
    try {
        await sendToEmail(new FormData(form), 'New Newsletter Subscriber - SunPeak Solar');
        alert('Subscribed successfully!');
        form.reset();
    } catch (err) {
        alert('Sorry, we could not subscribe you right now. Please try again later.');
    } finally {
        btn.disabled = false;
    }
}

/* ==========================================================================
   GLOBAL EVENTS & INIT
   ========================================================================== */
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.classList.toggle('scrolled', window.scrollY > 30);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeVipModal();
        closeRotationModal();
    }
});

document.getElementById('vipModal').addEventListener('click', (e) => {
    if (e.target.id === 'vipModal') closeVipModal();
});
document.getElementById('rotationModal').addEventListener('click', (e) => {
    if (e.target.id === 'rotationModal') closeRotationModal();
});

window.onload = () => {
    updateLikesDisplay();
    renderProperties('featured-page-grid', propertiesData.slice(0, 6));
    renderProperties('all-properties-grid', propertiesData);
    renderAgents();
    updateSlideState();
    switchView('home');

    // Auto-advance hero slider every 6 seconds
    sliderTimer = setInterval(nextSlide, 6000);
};
