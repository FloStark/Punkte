// Bäckerei Sorger Clickdummy Application State
const state = {
    user: {
        name: "Max Mustermann",
        points: 743, 
        tier: "Stammgast",
        cardNumber: "2839-4820-1948"
    },
    cart: [],
    activeReward: null,
    activeRewardQty: 1,
    activeCouponTimer: null,
    navigationHistory: []
};

// 19 original rewards from the screenshots
const rewardsData = [
    { 
        id: 1, 
        name: "-10 % auf ein Bio Steirerwandl", 
        points: 0, 
        image: "assets/reward_1.png",
        banner: "assets/reward_banner_1.png",
        desc: "Beim Kauf von einem Bio Steirerwandl erhältst du 10 % Preisnachlass — keine Punkte erforderlich, exklusiv für App-Mitglieder."
    },
    { 
        id: 2, 
        name: "Semmel", 
        points: 25, 
        image: "assets/reward_2.png",
        banner: "assets/reward_banner_2.png",
        desc: "Rund oder lang – goldbraun, glänzendes Weizengebäck mit rescher Kruste und leicht malzigem Geschmack"
    },
    { 
        id: 3, 
        name: "Bagel", 
        points: 40, 
        image: "assets/reward_3.png",
        banner: "assets/reward_banner_3.png",
        desc: "Leckerer Bagel nach Sorger Art."
    },
    { 
        id: 4, 
        name: "Kraftweckerl oder Kürbiskernweckerl", 
        points: 40, 
        image: "assets/reward_4.png",
        banner: "assets/reward_banner_4.png",
        desc: "Goldbraun gebackenes Weizenkleingebäck, mit Saatenmischung bestreut"
    },
    { 
        id: 5, 
        name: "Sorgerspitz", 
        points: 40, 
        image: "assets/reward_5.png",
        banner: "assets/reward_banner_5.png",
        desc: "Der Klassiker am österreichischen Weckerl-Himmel. Mit oder ohne Sesam."
    },
    { 
        id: 6, 
        name: "Sorger Kipferl", 
        points: 40, 
        image: "assets/reward_6.png",
        banner: "assets/reward_banner_6.png",
        desc: "Goldgelb gebackenes Kipferl mit süßlichem Geschmack"
    },
    { 
        id: 7, 
        name: "Käsestangerl oder Schinken-Käse-Stangerl", 
        points: 50, 
        image: "assets/reward_7.png",
        banner: "assets/reward_banner_7.png",
        desc: "Goldbraun gebackenes Feingebäck mit Käse und knackiger Kruste"
    },
    { 
        id: 8, 
        name: "Mini Striezel", 
        points: 50, 
        image: "assets/reward_8.png",
        banner: "assets/reward_banner_8.png",
        desc: "Süßer kleiner Striezel."
    },
    { 
        id: 9, 
        name: "Brioche Topfentascherl", 
        points: 70, 
        image: "assets/reward_9.png",
        banner: "assets/reward_banner_9.png",
        desc: "Ein süßes Briochetascherl gefüllt mit cremigem Topfen."
    },
    { 
        id: 10, 
        name: "Heißgetränk nach Wahl (Größe «Normal»)", 
        points: 70, 
        image: "assets/reward_10.png",
        banner: "assets/reward_banner_10.png",
        desc: "Ein Heißgetränk nach Wahl in der Größe «Normal»"
    },
    { 
        id: 11, 
        name: "Frankowitsch Aufstrich nach Wahl", 
        points: 130, 
        image: "assets/reward_11.png",
        banner: "assets/reward_banner_11.png",
        desc: "Serbischer, Curry, Wurstsalat, Ei oder Thunfisch Aufstrich von Frankowitsch"
    },
    { 
        id: 12, 
        name: "Stück Schnitte, Cake oder Tarte nach Wahl", 
        points: 130, 
        image: "assets/reward_12.png",
        banner: "assets/reward_banner_12.png",
        desc: "Da ist für jeden Geschmack etwas dabei – ob Frucht-Tiger, Schokoholic oder Creme-Aficionado: ein Stück Schnitte, Cake oder Tarte nach Wahl."
    },
    { 
        id: 13, 
        name: "Bio Max Vollkornbrot", 
        points: 150, 
        image: "assets/reward_13.png",
        banner: "assets/reward_banner_13.png",
        desc: "Unser Bio Max kommt zwar ohne Moritz, bringt aber maximalen Vollkorn-Genuss mit."
    },
    { 
        id: 14, 
        name: "Bäcker Müsli 300 g", 
        points: 170, 
        image: "assets/reward_14.png",
        banner: "assets/reward_banner_14.png",
        desc: "Hausgemachtes Bäckermüsli mit Zimt"
    },
    { 
        id: 15, 
        name: "Frühstück Morgenstund oder Guten Morgen", 
        points: 250, 
        image: "assets/reward_15.png",
        banner: "assets/reward_banner_15.png",
        desc: "Morgenstund oder Guten Morgen – Frühstück für 1 Person (Symbolbild)."
    },
    { 
        id: 16, 
        name: "Bio Kaffee Bohnen 250 g", 
        points: 275, 
        image: "assets/reward_16.png",
        banner: "assets/reward_banner_16.png",
        desc: "Arabica oder Espresso Blend (250 g) aus unserer Kaffeerösterei"
    },
    { 
        id: 17, 
        name: "Mittagsgericht", 
        points: 300, 
        image: "assets/reward_17.png",
        banner: "assets/reward_banner_17.png",
        desc: "Mittagsgericht (Tagesgericht ohne Suppe, ohne Salat) nach Wahl. Nur in ausgewählten Filialen gültig."
    },
    { 
        id: 18, 
        name: "Backkurs für sechs Kinder", 
        points: 1000, 
        image: "assets/reward_18.png",
        banner: "assets/reward_banner_18.png",
        desc: "Hierbei handelt es sich um einen Backkurs für Kinder zwischen 5 und 12 Jahren in unserer Erlebnisbackstube in Waltendorf. Bitte wende dich mit dem Hinweis auf die Einlösung der App-Prämie an backkurse@sorgerbrot.at, um einen passenden Termin zu vereinbaren."
    },
    { 
        id: 19, 
        name: "Bäckereiführung mit Frühstück für vier Personen", 
        points: 1500, 
        image: "assets/reward_19.png",
        banner: "assets/reward_banner_19.png",
        desc: "Hierbei handelt es sich um eine Führung durch unsere Backstube in Eggenberg sowie ein anschließendes Frühstück in der angrenzenden Filiale. Die Prämie gilt für vier teilnehmende Personen."
    }
];

// Pre-Order products data
const productsData = [
    { id: 1, name: "Sorger Hausbrot (1kg)", price: 4.80, weight: "1000g", image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600", desc: "Unser klassisches Roggenmischbrot mit Natursauerteig gebacken." },
    { id: 2, name: "Kaisersemmel frisch", price: 0.95, weight: "60g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600", desc: "Knusprig gebackene Semmel nach traditioneller Wiener Rezeptur." },
    { id: 3, name: "Apfelstrudel warm", price: 3.40, weight: "150g", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600", desc: "Gezogener Teig gefüllt mit saftigen steirischen Äpfeln und Zimt." },
    { id: 4, name: "Buttercroissant", price: 1.90, weight: "70g", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600", desc: "Feines Plundergebäck mit echtem Buttergeschmack." },
    { id: 5, name: "Kürbiskernweckerl", price: 1.50, weight: "80g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600", desc: "Herzhaftes Weckerl reichlich bestreut mit steirischen Kürbiskernen." }
];

// Branch locations data
const locationsData = [
    { id: 1, name: "Sorger Lendplatz", street: "Lendplatz 24-25", city: "8020 Graz", phone: "+43 316 714902", hours: "Mo-Sa: 06:00 - 18:30 Uhr, So: 07:00 - 17:00 Uhr", distance: "350 m" },
    { id: 2, name: "Sorger Hauptplatz (Ecke Sporgasse)", street: "Hauptplatz 4", city: "8010 Graz", phone: "+43 316 832810", hours: "Mo-Sa: 06:30 - 19:30 Uhr, So: 07:30 - 18:00 Uhr", distance: "1.2 km" },
    { id: 3, name: "Sorger Jakominiplatz", street: "Jakominiplatz 12", city: "8010 Graz", phone: "+43 316 812933", hours: "Mo-Fr: 05:30 - 20:00 Uhr, Sa: 06:00 - 18:00 Uhr, So: geschlossen", distance: "1.8 km" },
    { id: 4, name: "Sorger Geidorfplatz", street: "Geidorfplatz 2", city: "8010 Graz", phone: "+43 316 384022", hours: "Mo-Fr: 06:00 - 19:00 Uhr, Sa: 06:30 - 13:00 Uhr, So: 07:30 - 12:00 Uhr", distance: "2.1 km" }
];

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
    showScreen("screen-splash");
    
    setTimeout(() => {
        showScreen("screen-home");
    }, 2500);

    setupEventListeners();
    updateUI();
    renderRewardsFeed();
    renderShopProducts();
    renderLocations();
});

// Navigation Function
function showScreen(screenId) {
    const screens = document.querySelectorAll(".app-screen");
    screens.forEach(s => s.classList.remove("active"));
    
    const activeScreen = document.getElementById(screenId);
    if (activeScreen) {
        activeScreen.classList.add("active");
        state.navigationHistory.push(screenId);
    }
    
    const header = document.querySelector(".app-header");
    const menuIcon = document.getElementById("header-menu-icon");
    const backIcon = document.getElementById("header-back-icon");
    
    if (screenId === "screen-splash" || screenId === "screen-login") {
        if (header) header.style.display = "none";
    } else {
        if (header) header.style.display = "flex";
        
        const isRootScreen = ["screen-home", "screen-preorder", "screen-locations"].includes(screenId);
        if (isRootScreen) {
            if (menuIcon) menuIcon.style.display = "block";
            if (backIcon) backIcon.style.display = "none";
        } else {
            if (menuIcon) menuIcon.style.display = "none";
            if (backIcon) backIcon.style.display = "block";
        }
    }

    const mainPanel = document.querySelector(".app-main");
    if (mainPanel) mainPanel.scrollTop = 0;
    
    closeDrawer();
}

function navigateBack() {
    if (state.navigationHistory.length > 1) {
        state.navigationHistory.pop(); 
        const prevScreen = state.navigationHistory.pop(); 
        showScreen(prevScreen);
    }
}

// Drawer Sidebar Controls
function openDrawer() {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("drawer-menu");
    
    if (backdrop) {
        backdrop.style.display = "block";
        setTimeout(() => {
            backdrop.style.opacity = "1";
        }, 10);
    }
    if (drawer) drawer.classList.add("open");
}

function closeDrawer() {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("drawer-menu");
    
    if (drawer) drawer.classList.remove("open");
    if (backdrop) {
        backdrop.style.opacity = "0";
        setTimeout(() => {
            backdrop.style.display = "none";
        }, 300);
    }
}

// Refresh UI State
function updateUI() {
    document.querySelectorAll(".user-points-val").forEach(el => {
        el.textContent = state.user.points;
    });

    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = document.querySelector("#cart-badge");
    const floatingCart = document.querySelector("#floating-cart-bar");
    
    if (cartCount > 0) {
        if (cartBadge) {
            cartBadge.style.display = "flex";
            cartBadge.textContent = cartCount;
        }
        if (floatingCart) {
            floatingCart.style.display = "flex";
            floatingCart.querySelector(".count").textContent = cartCount;
            const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            floatingCart.querySelector(".price-sum").textContent = `€ ${totalPrice.toFixed(2)}`;
        }
    } else {
        if (cartBadge) cartBadge.style.display = "none";
        if (floatingCart) floatingCart.style.display = "none";
    }
}

// Render vertical rewards list
function renderRewardsFeed() {
    const container = document.getElementById("rewards-feed-list");
    if (!container) return;
    
    container.innerHTML = "";
    
    rewardsData.forEach(reward => {
        const isUnlocked = state.user.points >= reward.points;
        const feedItem = document.createElement("div");
        feedItem.className = "reward-feed-item";
        
        let pct = 100;
        let pointsText = `Punkte: ${reward.points}`;
        
        if (reward.points > 0 && !isUnlocked) {
            pct = (state.user.points / reward.points) * 100;
            const formattedCost = reward.points >= 1000 ? (reward.points / 1000).toFixed(3) : reward.points;
            pointsText = `Punkte: ${state.user.points}/${formattedCost}`;
        }
        
        const buttonHTML = isUnlocked 
            ? `<button class="reward-feed-btn" onclick="openRewardDetails(${reward.id}, event)">Einlösen</button>`
            : '';

        feedItem.innerHTML = `
            <div class="reward-feed-top" onclick="openRewardDetails(${reward.id}, event)" style="cursor:pointer;">
                <img src="${reward.image}" alt="${reward.name}" class="reward-feed-img">
                <div class="reward-feed-text">
                    <h4>${reward.name}</h4>
                    <span class="pts">${pointsText}</span>
                </div>
                ${buttonHTML}
            </div>
            <div class="reward-feed-progress-bg" onclick="openRewardDetails(${reward.id}, event)" style="cursor:pointer;">
                <div class="reward-feed-progress-fill" style="width: ${pct}%"></div>
            </div>
        `;
        
        container.appendChild(feedItem);
    });
}

// Open Reward Detail Screen
function openRewardDetails(rewardId, event) {
    if (event) event.stopPropagation();
    
    const reward = rewardsData.find(r => r.id === rewardId);
    if (!reward) return;
    
    state.activeReward = reward;
    
    const detailScreen = document.getElementById("screen-reward-detail");
    if (!detailScreen) return;
    
    detailScreen.querySelector(".reward-detail-hero img").src = reward.banner || reward.image;
    detailScreen.querySelector(".reward-detail-title").textContent = reward.name;
    detailScreen.querySelector(".reward-detail-desc").textContent = reward.desc;
    
    const hasPoints = state.user.points >= reward.points;
    const pointsIcon = detailScreen.querySelector("#prereq-points-icon");
    const pointsText = detailScreen.querySelector("#prereq-points-text");
    
    if (hasPoints) {
        if (pointsIcon) pointsIcon.className = "fas fa-check-circle check-icon";
        if (pointsText) pointsText.textContent = "Voraussetzungen zum Einlösen erfüllt";
    } else {
        if (pointsIcon) {
            pointsIcon.className = "far fa-times-circle check-icon";
            pointsIcon.style.color = "#C0392B";
        }
        if (pointsText) pointsText.textContent = `Noch ${reward.points - state.user.points} Punkte benötigt`;
    }

    const redeemBtn = detailScreen.querySelector("#reward-detail-redeem-btn");
    if (redeemBtn) {
        redeemBtn.onclick = () => {
            if (!hasPoints) {
                showToast(`Nicht genügend Punkte!`);
            } else {
                openRewardConfirmation();
            }
        };
    }
    
    showScreen("screen-reward-detail");
}

// Open Reward Confirmation screen
function openRewardConfirmation() {
    const reward = state.activeReward;
    if (!reward) return;
    
    state.activeRewardQty = 1;
    
    const confirmScreen = document.getElementById("screen-reward-confirm");
    if (!confirmScreen) return;
    
    confirmScreen.querySelector(".confirm-item-box img").src = reward.image;
    confirmScreen.querySelector(".confirm-item-box h4").textContent = reward.name;
    confirmScreen.querySelector(".confirm-item-box .pts").textContent = `Punkte: ${reward.points}`;
    
    updateConfirmConfirmationDetails();
    showScreen("screen-reward-confirm");
}

function updateConfirmConfirmationDetails() {
    const confirmScreen = document.getElementById("screen-reward-confirm");
    if (!confirmScreen) return;
    const reward = state.activeReward;
    
    confirmScreen.querySelector("#confirm-qty").textContent = state.activeRewardQty;
    
    const pointsCost = reward.points * state.activeRewardQty;
    const remaining = state.user.points - pointsCost;
    
    confirmScreen.querySelector(".pts-rem").textContent = `Verbleibende Punkte: ${remaining}`;
    
    const redeemBtn = confirmScreen.querySelector("#reward-confirm-submit-btn");
    if (redeemBtn) {
        redeemBtn.onclick = () => {
            if (state.user.points < pointsCost) {
                showToast("Zu wenig Punkte für diese Menge!");
            } else {
                state.user.points -= pointsCost;
                updateUI();
                renderRewardsFeed(); 
                triggerActiveCouponModal();
            }
        };
    }
}

function adjustConfirmQty(delta) {
    const reward = state.activeReward;
    const nextQty = state.activeRewardQty + delta;
    
    if (nextQty < 1) return;
    
    const totalCost = reward.points * nextQty;
    if (totalCost > state.user.points) {
        showToast("Nicht genug Punkte für eine größere Menge!");
        return;
    }
    
    state.activeRewardQty = nextQty;
    updateConfirmConfirmationDetails();
}

// Show Active Coupon timer Modal
function triggerActiveCouponModal() {
    const reward = state.activeReward;
    const qty = state.activeRewardQty;
    
    const modal = document.getElementById("coupon-timer-modal");
    const backdrop = document.getElementById("modal-backdrop");
    if (!modal) return;
    
    modal.querySelector(".coupon-title").textContent = `Gutschein: ${reward.name}`;
    modal.querySelector(".qty").textContent = `Anzahl: ${qty}`;
    modal.querySelector("img.coupon-img").src = reward.image;
    
    const now = new Date();
    const dateStr = String(now.getDate()).padStart(2, '0') + "." + 
                    String(now.getMonth() + 1).padStart(2, '0') + "." + 
                    now.getFullYear();
    const timeStr = String(now.getHours()).padStart(2, '0') + ":" + 
                    String(now.getMinutes()).padStart(2, '0');
    modal.querySelector(".timestamp").textContent = `${dateStr} - ${timeStr}`;
    
    let secondsLeft = 5 * 60;
    const timerDisplay = modal.querySelector(".countdown-timer");
    
    const formatTime = (secs) => {
        const m = String(Math.floor(secs / 60)).padStart(2, '0');
        const s = String(secs % 60).padStart(2, '0');
        return `${m}:${s}`;
    };
    
    if (timerDisplay) timerDisplay.textContent = formatTime(secondsLeft);
    
    if (state.activeCouponTimer) clearInterval(state.activeCouponTimer);
    
    state.activeCouponTimer = setInterval(() => {
        secondsLeft--;
        if (timerDisplay) timerDisplay.textContent = formatTime(secondsLeft);
        
        if (secondsLeft <= 0) {
            clearInterval(state.activeCouponTimer);
            closeActiveCoupon();
            showToast("Gutschein abgelaufen!");
        }
    }, 1000);
    
    if (backdrop) backdrop.style.display = "block";
    modal.classList.add("open");
}

function closeActiveCoupon() {
    if (state.activeCouponTimer) clearInterval(state.activeCouponTimer);
    
    const modal = document.getElementById("coupon-timer-modal");
    const backdrop = document.getElementById("modal-backdrop");
    
    if (modal) modal.classList.remove("open");
    if (backdrop) backdrop.style.display = "none";
    
    showScreen("screen-home");
    showToast("Gutschein erfolgreich entwertet!");
}

// Alias Funktion für den HTML-Button "Sofort entwerten"
function showEntwertenAlert() {
    // Falls Edge oder In-App-Browser window.confirm blockieren, fangen wir das hier ab
    setTimeout(() => {
        const konfirmation = window.confirm("Gutschein einlösen?");
        
        if (konfirmation) {
            closeActiveCoupon();
        } else {
            showToast("Vorgang abgebrochen.");
        }
    }, 50); // Der minimale Timeout entkoppelt den Browser-Thread vom Timer-Intervall
}

// Verarbeitet den Klick auf "Ja" oder "Nein"
function handleIosConfirm(isConfirmed) {
    const alertModal = document.getElementById("ios-alert-backdrop");
    if (alertModal) {
        alertModal.style.display = "none";
    }

    if (isConfirmed) {
        // User hat "Ja" geklickt -> Gutschein schließen und entwerten
        closeActiveCoupon();
    } else {
        // User hat "Nein" geklickt -> Toast anzeigen, Timer läuft weiter
        showToast("Vorgang abgebrochen.");
    }
}

// Receipt Scanner Simulation
function simulateScan() {
    const header = document.querySelector(".scanner-header");
    const footer = document.querySelector(".scanner-footer");
    
    if (header) header.innerHTML = `<h2>Scanne Kassenbon...</h2><p>Bitte ruhig halten</p>`;
    if (footer) {
        footer.style.opacity = "0.3";
        footer.style.pointerEvents = "none";
    }
    
    setTimeout(() => {
        const successOverlay = document.getElementById("scan-success-overlay");
        if (successOverlay) successOverlay.style.display = "flex";
        
        state.user.points += 15;
        updateUI();
        renderRewardsFeed();
    }, 1800);
}

function closeScanSuccess() {
    const successOverlay = document.getElementById("scan-success-overlay");
    if (successOverlay) successOverlay.style.display = "none";
    
    const header = document.querySelector(".scanner-header");
    const footer = document.querySelector(".scanner-footer");
    if (header) header.innerHTML = `<h2>Kassenbon einscannen</h2><p>Positioniere den Barcode im Rahmen</p>`;
    if (footer) {
        footer.style.opacity = "1";
        footer.style.pointerEvents = "auto";
    }
    
    showScreen("screen-home");
}

// Setup Event Listeners
function setupEventListeners() {
    const shutter = document.getElementById("scanner-shutter");
    if (shutter) {
        shutter.addEventListener("click", simulateScan);
    }
    
    const locSearch = document.getElementById("location-search");
    if (locSearch) {
        locSearch.addEventListener("input", (e) => {
            renderLocations(e.target.value);
        });
    }

    const shopSearch = document.getElementById("product-search");
    if (shopSearch) {
        shopSearch.addEventListener("input", (e) => {
            renderShopProducts(e.target.value);
        });
    }
}

// Render pre-order products
function renderShopProducts(filter = "") {
    const container = document.getElementById("shop-products-list");
    if (!container) return;
    container.innerHTML = "";
    
    const query = filter.toLowerCase().trim();
    const filtered = productsData.filter(p => 
        p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query)
    );
    
    filtered.forEach(p => {
        const row = document.createElement("div");
        row.className = "product-item";
        row.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="product-details">
                <div>
                    <h4>${p.name}</h4>
                    <p>${p.desc}</p>
                </div>
                <div class="product-bottom">
                    <span class="product-price">€ ${p.price.toFixed(2)}</span>
                    <button class="add-cart-btn" onclick="addToCart(${p.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(row);
    });
}

// Cart actions
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        existing.qty++;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }
    
    showToast(`${product.name} hinzugefügt`);
    updateUI();
}

function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex(item => item.id === productId);
    if (idx === -1) return;
    
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
    }
    updateUI();
    renderCartModal();
}

function showCart() {
    if (state.cart.length === 0) return;
    renderCartModal();
    const backdrop = document.getElementById("modal-backdrop");
    const cartModal = document.getElementById("cart-modal");
    if (backdrop) backdrop.style.display = "block";
    if (cartModal) cartModal.style.display = "flex";
}

function closeCart() {
    const backdrop = document.getElementById("modal-backdrop");
    const cartModal = document.getElementById("cart-modal");
    if (backdrop) backdrop.style.display = "none";
    if (cartModal) cartModal.style.display = "none";
}

function renderCartModal() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;
    container.innerHTML = "";
    
    let subtotal = 0;
    
    state.cart.forEach(item => {
        const sum = item.price * item.qty;
        subtotal += sum;
        
        const row = document.createElement("div");
        row.className = "cart-item-row";
        row.innerHTML = `
            <div class="details">
                <span class="name">${item.name}</span>
                <span class="price">€ ${item.price.toFixed(2)} Stk.</span>
            </div>
            <div class="qty-selector">
                <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
                <span style="font-weight:600; font-size:14px; min-width:16px; text-align:center;">${item.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
                <span style="font-weight:700; font-size:14px; margin-left:10px; min-width:55px; text-align:right;">€ ${sum.toFixed(2)}</span>
            </div>
        `;
        container.appendChild(row);
    });

    const branchSelect = document.getElementById("checkout-branch");
    if (branchSelect && branchSelect.children.length <= 1) {
        branchSelect.innerHTML = '<option value="" disabled selected>Filiale wählen...</option>';
        locationsData.forEach(l => {
            const opt = document.createElement("option");
            opt.value = l.id;
            opt.textContent = l.name;
            branchSelect.appendChild(opt);
        });
    }

    const timeSelect = document.getElementById("checkout-time");
    if (timeSelect) {
        timeSelect.innerHTML = '<option value="" disabled selected>Abholzeit wählen...</option>';
        const now = new Date();
        for (let i = 1; i <= 4; i++) {
            const fut = new Date(now.getTime() + (i * 45 * 60 * 1000));
            const h = String(fut.getHours()).padStart(2, '0');
            const m = String(fut.getMinutes()).padStart(2, '0');
            const opt = document.createElement("option");
            opt.value = `${h}:${m}`;
            opt.textContent = `Heute, ca. ${h}:${m} Uhr`;
            timeSelect.appendChild(opt);
        }
    }

    document.querySelectorAll("#checkout-total-price, #checkout-total-price-final").forEach(el => {
        el.textContent = `€ ${subtotal.toFixed(2)}`;
    });
}

function submitCheckout() {
    const branch = document.getElementById("checkout-branch").value;
    const time = document.getElementById("checkout-time").value;
    
    if (!branch || !time) {
        showToast("Bitte Filiale und Abholzeit wählen!");
        return;
    }

    const chosenBranch = locationsData.find(l => l.id == branch);
    closeCart();
    
    const orderScreen = document.getElementById("screen-order-success");
    if (!orderScreen) return;
    
    const orderId = Math.floor(1000 + Math.random() * 9000);
    
    orderScreen.querySelector(".order-code-highlight").textContent = `#SOR-${orderId}`;
    
    const checkoutTotal = document.getElementById("checkout-total-price");
    const totalText = checkoutTotal ? checkoutTotal.textContent : "€ 0.00";
    
    orderScreen.querySelector(".order-summary-details").innerHTML = `
        <div style="margin-bottom:8px;"><strong>Abholort:</strong> ${chosenBranch.name}</div>
        <div style="margin-bottom:8px;"><strong>Abholzeit:</strong> Heute, ca. ${time} Uhr</div>
        <div style="margin-bottom:8px;"><strong>Betrag:</strong> ${totalText} (Zahlung vor Ort)</div>
    `;

    state.cart = [];
    updateUI();
    showScreen("screen-order-success");
}

// Render Locations store finder
function renderLocations(filter = "") {
    const container = document.getElementById("locations-list");
    if (!container) return;
    container.innerHTML = "";
    
    const query = filter.toLowerCase().trim();
    const filtered = locationsData.filter(l => 
        l.name.toLowerCase().includes(query) || l.street.toLowerCase().includes(query)
    );

    filtered.forEach(l => {
        const card = document.createElement("div");
        card.className = "location-card";
        card.onclick = () => showLocationDetails(l);
        card.innerHTML = `
            <div class="location-header">
                <h3>${l.name}</h3>
                <span class="distance">${l.distance}</span>
            </div>
            <div class="location-body">
                <span><i class="fas fa-map-marker-alt" style="margin-right:6px; color:var(--brand-brown);"></i>${l.street}, ${l.city}</span>
                <span><i class="fas fa-clock" style="margin-right:6px; color:var(--brand-brown);"></i>${l.hours.split(',')[0]}</span>
            </div>
            <div class="location-status open">
                <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:var(--brand-sage); margin-right:4px;"></span>
                Jetzt geöffnet
            </div>
        `;
        container.appendChild(card);
    });
}

function showLocationDetails(branch) {
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modal = document.getElementById("location-details-modal");
    if (!modal) return;
    
    modal.querySelector(".modal-title").textContent = branch.name;
    modal.querySelector(".branch-address").innerHTML = `<i class="fas fa-map-marker-alt" style="color:var(--brand-brown);"></i> ${branch.street}, ${branch.city}`;
    modal.querySelector(".branch-phone").innerHTML = `<i class="fas fa-phone" style="color:var(--brand-brown);"></i> ${branch.phone}`;
    modal.querySelector(".branch-hours").innerHTML = `
        <div style="font-weight:700; margin-bottom:6px;"><i class="fas fa-clock" style="color:var(--brand-brown); margin-right:6px;"></i>Öffnungszeiten:</div>
        <div style="padding-left: 20px;">${branch.hours.replace(/,/g, '<br>')}</div>
    `;

    modal.querySelector(".branch-map-mock").innerHTML = `
        <div style="width:100%; height:100%; background-color:#FAF9F6; border-radius:12px; display:flex; flex-direction:column; justify-content:center; align-items:center; border: 1px solid var(--border-color); color:var(--brand-brown);">
            <i class="fas fa-map-marked-alt" style="font-size:28px; color:var(--brand-brown); margin-bottom:6px;"></i>
            <span style="font-weight:600; font-size:12px;">Interaktive Karte</span>
        </div>
    `;

    if (modalBackdrop) modalBackdrop.style.display = "block";
    modal.style.display = "flex";
}

function closeLocationDetails() {
    const backdrop = document.getElementById("modal-backdrop");
    const modal = document.getElementById("location-details-modal");
    if (backdrop) backdrop.style.display = "none";
    if (modal) modal.style.display = "none";
}

// Show Toast Alerts
function showToast(message) {
    const toast = document.getElementById("app-toast");
    if (!toast) return;
    
    toast.querySelector("span").textContent = message;
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Mock Logins
function simulateLogin() {
    showScreen("screen-home");
    showToast("Erfolgreich eingeloggt!");
}