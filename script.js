
"use strict";

/* ==========================================
   FRESHBASKET GLOBAL
   Frontend shopping demonstration
========================================== */

const categories = [
    {
        id: "vegetables",
        name: "Vegetables",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
    },
    {
        id: "fruits",
        name: "Fruits",
        image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500"
    },
    {
        id: "grocery",
        name: "Grocery & Staples",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"
    },
    {
        id: "dairy",
        name: "Dairy",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
    },
    {
        id: "bakery",
        name: "Bakery",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
    },
    {
        id: "snacks",
        name: "Snacks",
        image: "https://images.unsplash.com/photo-1621939514649-280e2aa8c2a9?w=500"
    },
    {
        id: "beverages",
        name: "Beverages",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500"
    },
    {
        id: "personal-care",
        name: "Personal Care",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: "household",
        name: "Household Cleaning",
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500"
    },
    {
        id: "home",
        name: "Kitchen & Home",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"
    },
    {
        id: "baby",
        name: "Baby Care",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500"
    },
    {
        id: "stationery",
        name: "Stationery",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500"
    },
    {
        id: "pet",
        name: "Pet Care",
        image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=500"
    },
    {
        id: "frozen",
        name: "Frozen Foods",
        image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=500"
    }
];

const products = [
    {
        id: "FB001",
        name: "Fresh Red Apples",
        category: "fruits",
        price: 180,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700",
        description: "Crisp and delicious apples for everyday enjoyment."
    },
    {
        id: "FB002",
        name: "Fresh Bananas",
        category: "fruits",
        price: 60,
        unit: "dozen",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700",
        description: "Naturally sweet bananas, perfect for snacks and breakfast."
    },
    {
        id: "FB003",
        name: "Fresh Broccoli",
        category: "vegetables",
        price: 90,
        unit: "piece",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700",
        description: "Fresh green broccoli for delicious everyday meals."
    },
    {
        id: "FB004",
        name: "Fresh Tomatoes",
        category: "vegetables",
        price: 45,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700",
        description: "Juicy tomatoes for salads, sauces and cooking."
    },
    {
        id: "FB005",
        name: "Whole Milk",
        category: "dairy",
        price: 65,
        unit: "litre",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700",
        description: "Everyday milk for your family and favourite recipes."
    },
    {
        id: "FB006",
        name: "Fresh Bakery Bread",
        category: "bakery",
        price: 50,
        unit: "loaf",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700",
        description: "Soft and tasty bread for breakfast and sandwiches."
    },
    {
        id: "FB007",
        name: "Orange Juice",
        category: "beverages",
        price: 120,
        unit: "bottle",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700",
        description: "Refreshing orange juice for a bright start to your day."
    },
    {
        id: "FB008",
        name: "Breakfast Cereal",
        category: "grocery",
        price: 210,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?w=700",
        description: "A convenient breakfast choice for busy mornings."
    },
    {
        id: "FB009",
        name: "Fresh Carrots",
        category: "vegetables",
        price: 55,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700",
        description: "Versatile carrots for cooking, salads and snacks."
    },
    {
        id: "FB010",
        name: "Fresh Strawberries",
        category: "fruits",
        price: 160,
        unit: "box",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=700",
        description: "Sweet strawberries for desserts and fruit bowls."
    },
    {
        id: "FB011",
        name: "Potato Chips",
        category: "snacks",
        price: 35,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=700",
        description: "A crunchy snack for your everyday breaks."
    },
    {
        id: "FB012",
        name: "Natural Yogurt",
        category: "dairy",
        price: 75,
        unit: "cup",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700",
        description: "Smooth yogurt for breakfast and recipes."
    },
    {
        id: "FB013",
        name: "Green Grapes",
        category: "fruits",
        price: 110,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=700",
        description: "Fresh grapes for snacks and fruit platters."
    },
    {
        id: "FB014",
        name: "Fresh Spinach",
        category: "vegetables",
        price: 40,
        unit: "bunch",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=700",
        description: "Leafy greens for nutritious everyday meals."
    },
    {
        id: "FB015",
        name: "Premium Rice",
        category: "grocery",
        price: 90,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700",
        description: "A pantry staple for your favourite meals."
    },
    {
        id: "FB016",
        name: "Orange Biscuits",
        category: "snacks",
        price: 45,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=700",
        description: "A sweet treat to enjoy with tea or coffee."
    },
    {
        id: "FB017",
        name: "Ground Coffee",
        category: "beverages",
        price: 250,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700",
        description: "Coffee for your favourite morning routine."
    },
    {
        id: "FB018",
        name: "Hand Wash",
        category: "personal-care",
        price: 95,
        unit: "bottle",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
        description: "An everyday personal care essential."
    },
    {
        id: "FB019",
        name: "Dishwashing Liquid",
        category: "household",
        price: 85,
        unit: "bottle",
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=700",
        description: "A household cleaning essential for your kitchen."
    },
    {
        id: "FB020",
        name: "Kitchen Storage Jar",
        category: "home",
        price: 140,
        unit: "piece",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=700",
        description: "A practical addition to your kitchen."
    },
    {
        id: "FB021",
        name: "Baby Care Essentials",
        category: "baby",
        price: 199,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=700",
        description: "Everyday essentials for family shopping."
    },
    {
        id: "FB022",
        name: "Notebook Set",
        category: "stationery",
        price: 120,
        unit: "set",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700",
        description: "Notebooks for notes, ideas and everyday writing."
    },
    {
        id: "FB023",
        name: "Pet Care Food",
        category: "pet",
        price: 220,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=700",
        description: "A convenient pet care shopping essential."
    },
    {
        id: "FB024",
        name: "Frozen Vegetables",
        category: "frozen",
        price: 130,
        unit: "pack",
        image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=700",
        description: "Convenient frozen vegetables for quick meals."
    }
];

/* ==========================================
   STORAGE
========================================== */

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.warn("Could not read browser storage:", error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn("Could not save browser storage:", error);
        showToast("Your browser could not save this change.");
    }
}

let cart = readStorage("fbg_cart", []);
let wishlist = readStorage("fbg_wishlist", []);

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(wishlist)) wishlist = [];

let activeCategory = "all";
let currentSearch = "";

/* ==========================================
   HELPERS
========================================== */

const $ = (selector) => document.querySelector(selector);

function money(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(amount);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function getProduct(id) {
    return products.find(product => product.id === id);
}

function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function saveCart() {
    writeStorage("fbg_cart", cart);
    updateCart();
}

function saveWishlist() {
    writeStorage("fbg_wishlist", wishlist);
    updateWishlistCount();
}

/* ==========================================
   CATEGORY DISPLAY
========================================== */

function renderCategories() {
    const grid = $("#categoryGrid");
    if (!grid) return;

    grid.innerHTML = categories.map(category => `
        <button class="category-card"
            type="button"
            data-category="${category.id}"
            aria-label="Shop ${escapeHTML(category.name)}">
            <img src="${category.image}"
                alt="${escapeHTML(category.name)}"
                loading="lazy">
            <strong>${escapeHTML(category.name)}</strong>
        </button>
    `).join("");

    grid.querySelectorAll(".category-card").forEach(card => {
        card.addEventListener("click", () => {
            setCategory(card.dataset.category);
            $("#shop").scrollIntoView({ behavior: "smooth" });
        });
    });
}

/* ==========================================
   PRODUCT DISPLAY
========================================== */

function renderProducts() {
    const grid = $("#productGrid");
    const emptyState = $("#emptyState");
    const resultCount = $("#resultCount");

    if (!grid) return;

    let filtered = products.filter(product => {
        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        const searchText =
            `${product.name} ${product.category} ${product.description}`.toLowerCase();

        const matchesSearch = searchText.includes(currentSearch.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const sortValue = $("#sortSelect")?.value || "featured";

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    resultCount.textContent = `${filtered.length} product(s) found`;

    if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyState?.classList.remove("hidden");
        return;
    }

    emptyState?.classList.add("hidden");

    grid.innerHTML = filtered.map(product => {
        const category = categories.find(
            item => item.id === product.category
        );

        const isSaved = wishlist.includes(product.id);

        return `
            <article class="product-card">
                <div class="product-image">
                    <img src="${product.image}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy">

                    <button class="wishlist-toggle ${isSaved ? "active" : ""}"
                        type="button"
                        data-wishlist="${product.id}"
                        aria-label="Toggle wishlist">
                        ${isSaved ? "♥" : "♡"}
                    </button>
                </div>

                <div class="product-info">
                    <span class="product-category">
                        ${escapeHTML(category?.name || product.category)}
                    </span>

                    <h3>${escapeHTML(product.name)}</h3>

                    <p class="product-description">
                        ${escapeHTML(product.description)}
                    </p>

                    <div class="product-bottom">
                        <div>
                            <div class="product-price">${money(product.price)}</div>
                            <span class="product-unit">per ${escapeHTML(product.unit)}</span>
                        </div>

                        <button class="add-cart"
                            type="button"
                            data-add="${product.id}">
                            + Add
                        </button>
                    </div>

                    <button class="view-product"
                        type="button"
                        data-view="${product.id}">
                        View details
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

/* ==========================================
   FILTER AND SEARCH
========================================== */

function setCategory(category) {
    activeCategory = category;

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });

    renderProducts();
}

$("#filterButtons")?.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    setCategory(button.dataset.category);
});

$("#sortSelect")?.addEventListener("change", renderProducts);

$("#searchForm")?.addEventListener("submit", event => {
    event.preventDefault();

    currentSearch = $("#searchInput").value.trim();
    setCategory("all");

    $("#shop").scrollIntoView({ behavior: "smooth" });
});

$("#searchInput")?.addEventListener("input", event => {
    currentSearch = event.target.value.trim();
    renderProducts();
});

$("#resetSearch")?.addEventListener("click", () => {
    currentSearch = "";
    activeCategory = "all";

    $("#searchInput").value = "";
    setCategory("all");
});

/* ==========================================
   PRODUCT ACTIONS
========================================== */

$("#productGrid")?.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const wishlistButton = event.target.closest("[data-wishlist]");
    const viewButton = event.target.closest("[data-view]");

    if (addButton) {
        addToCart(addButton.dataset.add);
    }

    if (wishlistButton) {
        toggleWishlist(wishlistButton.dataset.wishlist);
    }

    if (viewButton) {
        openProductDetails(viewButton.dataset.view);
    }
});

function addToCart(productId) {
    const product = getProduct(productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            unit: product.unit,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    showToast(`${product.name} added to your cart.`);
}

function toggleWishlist(productId) {
    const product = getProduct(productId);
    if (!product) return;

    if (wishlist.includes(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
        showToast("Removed from wishlist.");
    } else {
        wishlist.push(productId);
        showToast("Added to wishlist.");
    }

    saveWishlist();
    renderProducts();
    renderWishlist();
}

function openProductDetails(productId) {
    const product = getProduct(productId);
    if (!product) return;

    const category = categories.find(
        item => item.id === product.category
    );

    $("#productModalContent").innerHTML = `
        <div class="modal-product">
            <img src="${product.image}" alt="${escapeHTML(product.name)}">

            <div>
                <span class="product-category">
                    ${escapeHTML(category?.name || product.category)}
                </span>

                <h2>${escapeHTML(product.name)}</h2>

                <div class="product-price">${money(product.price)}</div>
                <span class="product-unit">per ${escapeHTML(product.unit)}</span>

                <p>${escapeHTML(product.description)}</p>

                <button class="btn btn-primary" type="button"
                    id="modalAddToCart">
                    Add to Cart
                </button>
            </div>
        </div>
    `;

    $("#productModal").classList.add("active");

    $("#modalAddToCart").addEventListener("click", () => {
        addToCart(productId);
        $("#productModal").classList.remove("active");
    });
}

/* ==========================================
   CART
========================================== */

function updateCart() {
    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    $("#cartCount").textContent = totalQuantity;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    $("#cartTotal").textContent = money(total);

    renderCart();
}

function renderCart() {
    const container = $("#cartItems");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Explore our products and add your favourites.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${escapeHTML(item.name)}">

            <div>
                <h4>${escapeHTML(item.name)}</h4>
                <p>${money(item.price * item.quantity)}</p>

                <div class="quantity-control">
                    <button type="button"
                        data-quantity="-1"
                        data-id="${item.id}"
                        aria-label="Decrease quantity">−</button>

                    <span>${item.quantity}</span>

                    <button type="button"
                        data-quantity="1"
                        data-id="${item.id}"
                        aria-label="Increase quantity">+</button>
                </div>
            </div>

            <button class="remove-item"
                type="button"
                data-remove="${item.id}">
                Remove
            </button>
        </div>
    `).join("");
}

$("#cartItems")?.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");

    if (quantityButton) {
        const item = cart.find(
            product => product.id === quantityButton.dataset.id
        );

        if (!item) return;

        item.quantity += Number(quantityButton.dataset.quantity);

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== item.id);
        }

        saveCart();
    }

    if (removeButton) {
        cart = cart.filter(
            item => item.id !== removeButton.dataset.remove
        );

        saveCart();
        showToast("Product removed from cart.");
    }
});

/* ==========================================
   WISHLIST
========================================== */

function updateWishlistCount() {
    $("#wishlistCount").textContent = wishlist.length;
}

function renderWishlist() {
    const container = $("#wishlistItems");
    if (!container) return;

    const savedProducts = wishlist
        .map(id => getProduct(id))
        .filter(Boolean);

    if (savedProducts.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <span>♡</span>
                <h3>Your wishlist is empty</h3>
                <p>Save products you would like to find later.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = savedProducts.map(product => `
        <div class="cart-item">
            <img src="${product.image}" alt="${escapeHTML(product.name)}">

            <div>
                <h4>${escapeHTML(product.name)}</h4>
                <p>${money(product.price)}</p>

                <button class="view-product"
                    type="button"
                    data-wishlist-add="${product.id}">
                    Add to cart
                </button>
            </div>

            <button class="remove-item"
                type="button"
                data-wishlist-remove="${product.id}">
                Remove
            </button>
        </div>
    `).join("");
}

$("#wishlistItems")?.addEventListener("click", event => {
    const addButton = event.target.closest("[data-wishlist-add]");
    const removeButton = event.target.closest("[data-wishlist-remove]");

    if (addButton) {
        addToCart(addButton.dataset.wishlistAdd);
    }

    if (removeButton) {
        wishlist = wishlist.filter(
            id => id !== removeButton.dataset.wishlistRemove
        );

        saveWishlist();
        renderWishlist();
        renderProducts();
        showToast("Removed from wishlist.");
    }
});

/* ==========================================
   DRAWERS
========================================== */

function openDrawer(drawerId) {
    closeDrawers();

    $("#" + drawerId)?.classList.add("active");
    $("#overlay")?.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeDrawers() {
    $("#cartDrawer")?.classList.remove("active");
    $("#wishlistDrawer")?.classList.remove("active");
    $("#overlay")?.classList.remove("active");
    document.body.style.overflow = "";
}

$("#cartButton")?.addEventListener("click", () => {
    openDrawer("cartDrawer");
});

$("#wishlistButton")?.addEventListener("click", () => {
    renderWishlist();
    openDrawer("wishlistDrawer");
});

$("#closeCart")?.addEventListener("click", closeDrawers);
$("#closeWishlist")?.addEventListener("click", closeDrawers);
$("#overlay")?.addEventListener("click", closeDrawers);

/* ==========================================
   MOBILE MENU
========================================== */

$("#menuToggle")?.addEventListener("click", () => {
    $("#navLinks")?.classList.toggle("open");
});

$("#navLinks")?.addEventListener("click", event => {
    if (event.target.closest("a")) {
        $("#navLinks").classList.remove("open");
    }
});

/* ==========================================
   MODALS
========================================== */

$("#closeProductModal")?.addEventListener("click", () => {
    $("#productModal").classList.remove("active");
});

$("#productModal")?.addEventListener("click", event => {
    if (event.target.id === "productModal") {
        $("#productModal").classList.remove("active");
    }
});

$("#closeCheckout")?.addEventListener("click", () => {
    $("#checkoutModal").classList.remove("active");
});

/* ==========================================
   DEMO CHECKOUT
========================================== */

$("#checkoutButton")?.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }

    closeDrawers();
    $("#checkoutMessage").textContent = "";
    $("#checkoutModal").classList.add("active");
});

$("#checkoutForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        showToast("Your cart is empty.");
        $("#checkoutModal").classList.remove("active");
        return;
    }

    const orderReference =
        "FBG-" + Date.now().toString().slice(-8);

    $("#checkoutMessage").textContent =
        `Demo order ${orderReference} was simulated successfully. No payment was taken and no real order was placed.`;

    cart = [];
    saveCart();

    event.target.reset();
    showToast("Demo checkout completed.");
});

/* ==========================================
   NEWSLETTER AND CONTACT DEMOS
========================================== */

$("#newsletterForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const email = $("#newsletterEmail").value.trim();

    if (!email) return;

    showToast("Thank you for your interest!");
    event.target.reset();
});

$("#contactForm")?.addEventListener("submit", event => {
    event.preventDefault();

    showToast("This contact form is a demo and is not connected to a support inbox.");
    event.target.reset();
});

/* ==========================================
   KEYBOARD ACCESSIBILITY
========================================== */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeDrawers();
        $("#productModal")?.classList.remove("active");
        $("#checkoutModal")?.classList.remove("active");
    }
});

/* ==========================================
   INITIALIZE WEBSITE
========================================== */

function initializeWebsite() {
    renderCategories();
    renderProducts();
    updateCart();
    updateWishlistCount();
    renderWishlist();

    $("#currentYear").textContent = new Date().getFullYear();
}

initializeWebsite();
