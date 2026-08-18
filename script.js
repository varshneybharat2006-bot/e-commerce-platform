/* =========================================
   PRODUCT DATA
========================================= */

const products = [

    {
        id: 1,
        name: "Premium T-Shirt",
        category: "Clothing",
        price: 799,
        description: "Comfortable premium cotton t-shirt.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 2,
        name: "Running Shoes",
        category: "Footwear",
        price: 2499,
        description: "Lightweight shoes for everyday running.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 3,
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        description: "Modern smartwatch with fitness tracking.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 4,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2999,
        description: "High-quality wireless headphones.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 5,
        name: "Classic Jeans",
        category: "Clothing",
        price: 1499,
        description: "Classic denim jeans for everyday wear.",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 6,
        name: "Leather Backpack",
        category: "Accessories",
        price: 1899,
        description: "Stylish backpack for work and travel.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 7,
        name: "Sports Jacket",
        category: "Clothing",
        price: 2199,
        description: "Comfortable jacket for outdoor activities.",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 8,
        name: "Sunglasses",
        category: "Accessories",
        price: 999,
        description: "Stylish sunglasses with UV protection.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    }

];


/* =========================================
   CART
========================================= */

let cart = JSON.parse(
    localStorage.getItem("shopzoneCart")
) || [];


/* =========================================
   ROUTER
========================================= */

function router() {

    const path = window.location.hash || "#/";

    if (path === "#/") {

        showHome();

    } else if (path === "#/products") {

        showProducts();

    } else if (path === "#/cart") {

        showCart();

    } else if (path === "#/about") {

        showAbout();

    } else {

        showHome();
    }

}


/* =========================================
   HOME PAGE
========================================= */

function showHome() {

    document.getElementById("app").innerHTML = `

        <section class="hero">

            <div class="container hero-content">

                <h1>
                    Shop Smart.
                    <span>Live Better.</span>
                </h1>

                <p>
                    Discover quality products at amazing prices.
                    Explore our modern online store.
                </p>

                <a
                    href="#/products"
                    class="btn primary-btn"
                >
                    Explore Products
                </a>

            </div>

        </section>


        <section class="section">

            <div class="container">

                <div class="section-title">

                    <h2>Featured Products</h2>

                    <p>
                        Check out our popular products
                    </p>

                </div>

                <div
                    class="products-grid"
                    id="featuredProducts"
                ></div>

            </div>

        </section>
    `;


    const featured =
        products.slice(0, 4);

    renderProducts(
        featured,
        "featuredProducts"
    );

}


/* =========================================
   PRODUCTS PAGE
========================================= */

function showProducts() {

    document.getElementById("app").innerHTML = `

        <section class="section">

            <div class="container">

                <div class="section-title">

                    <h2>All Products</h2>

                    <p>
                        Find the perfect product for you
                    </p>

                </div>


                <div class="search-section">

                    <div class="search-controls">

                        <input
                            type="text"
                            id="searchInput"
                            class="search-input"
                            placeholder="Search products..."
                        >

                        <select
                            id="categorySelect"
                            class="category-select"
                        >

                            <option value="All">
                                All Categories
                            </option>

                            <option value="Clothing">
                                Clothing
                            </option>

                            <option value="Footwear">
                                Footwear
                            </option>

                            <option value="Electronics">
                                Electronics
                            </option>

                            <option value="Accessories">
                                Accessories
                            </option>

                        </select>

                    </div>

                </div>


                <div
                    class="products-grid"
                    id="productsContainer"
                ></div>

            </div>

        </section>
    `;


    renderProducts(
        products,
        "productsContainer"
    );


    const searchInput =
        document.getElementById(
            "searchInput"
        );

    const categorySelect =
        document.getElementById(
            "categorySelect"
        );


    function filterProducts() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();

        const category =
            categorySelect.value;


        const filtered =
            products.filter(product => {

                const matchesSearch =
                    product.name
                        .toLowerCase()
                        .includes(search);

                const matchesCategory =
                    category === "All" ||
                    product.category === category;

                return (
                    matchesSearch &&
                    matchesCategory
                );

            });


        renderProducts(
            filtered,
            "productsContainer"
        );

    }


    searchInput.addEventListener(
        "input",
        filterProducts
    );

    categorySelect.addEventListener(
        "change",
        filterProducts
    );

}


/* =========================================
   RENDER PRODUCTS
========================================= */

function renderProducts(
    productList,
    containerId
) {

    const container =
        document.getElementById(containerId);


    if (productList.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <h2>
                    No Products Found
                </h2>

                <p>
                    Try another search.
                </p>

            </div>
        `;

        return;
    }


    container.innerHTML =
        productList.map(product => `

            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                    loading="lazy"
                >


                <div class="product-content">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3 class="product-title">
                        ${product.name}
                    </h3>

                    <p class="product-description">
                        ${product.description}
                    </p>


                    <div class="product-bottom">

                        <span class="price">
                            ₹${product.price}
                        </span>

                        <button
                            class="add-btn"
                            onclick="addToCart(${product.id})"
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        `).join("");

}


/* =========================================
   ADD TO CART
========================================= */

function addToCart(productId) {

    const product =
        products.find(
            item => item.id === productId
        );


    const existing =
        cart.find(
            item => item.id === productId
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCartCount();

    alert(
        `${product.name} added to cart!`
    );

}


/* =========================================
   CART PAGE
========================================= */

function showCart() {

    const app =
        document.getElementById("app");


    if (cart.length === 0) {

        app.innerHTML = `

            <section class="cart-container">

                <div class="container">

                    <div class="empty">

                        <h2>
                            🛒 Your Cart is Empty
                        </h2>

                        <p>
                            Add some products to your cart.
                        </p>

                        <br>

                        <a
                            href="#/products"
                            class="btn primary-btn"
                        >
                            Browse Products
                        </a>

                    </div>

                </div>

            </section>
        `;

        return;
    }


    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );


    const totalItems =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    app.innerHTML = `

        <section class="cart-container">

            <div class="container">

                <h1>
                    Shopping Cart
                </h1>

                <br>


                <div class="cart-layout">

                    <div
                        class="cart-items"
                        id="cartItems"
                    ></div>


                    <div class="cart-summary">

                        <h2>
                            Order Summary
                        </h2>

                        <div class="summary-row">

                            <span>
                                Items
                            </span>

                            <span>
                                ${totalItems}
                            </span>

                        </div>


                        <div class="summary-row">

                            <span>
                                Subtotal
                            </span>

                            <span>
                                ₹${total}
                            </span>

                        </div>


                        <div class="summary-row">

                            <span>
                                Delivery
                            </span>

                            <span>
                                Free
                            </span>

                        </div>


                        <div class="summary-row total">

                            <span>
                                Total
                            </span>

                            <span>
                                ₹${total}
                            </span>

                        </div>


                        <button
                            class="btn primary-btn"
                            style="width:100%; margin-top:20px;"
                            onclick="checkout()"
                        >
                            Proceed to Checkout
                        </button>

                    </div>

                </div>

            </div>

        </section>
    `;


    renderCartItems();

}


/* =========================================
   RENDER CART ITEMS
========================================= */

function renderCartItems() {

    const container =
        document.getElementById(
            "cartItems"
        );


    if (!container) return;


    container.innerHTML =
        cart.map(item => `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >


                <div class="cart-item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        ₹${item.price}
                    </p>


                    <div
                        class="quantity-controls"
                    >

                        <button
                            onclick="changeQuantity(
                                ${item.id},
                                -1
                            )"
                        >
                            -
                        </button>

                        <strong>
                            ${item.quantity}
                        </strong>

                        <button
                            onclick="changeQuantity(
                                ${item.id},
                                1
                            )"
                        >
                            +
                        </button>

                    </div>

                </div>


                <button
                    class="remove-btn"
                    onclick="removeFromCart(
                        ${item.id}
                    )"
                >
                    Remove
                </button>

            </div>

        `).join("");

}


/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(
    productId,
    amount
) {

    const item =
        cart.find(
            item => item.id === productId
        );


    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item => item.id !== productId
            );

    }


    saveCart();

    updateCartCount();

    showCart();

}


/* =========================================
   REMOVE FROM CART
========================================= */

function removeFromCart(productId) {

    cart =
        cart.filter(
            item => item.id !== productId
        );


    saveCart();

    updateCartCount();

    showCart();

}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {

    alert(
        "Checkout feature is ready for backend/payment integration."
    );

}


/* =========================================
   ABOUT PAGE
========================================= */

function showAbout() {

    document.getElementById("app").innerHTML = `

        <section class="about">

            <div class="container">

                <div class="about-box">

                    <h1>
                        About ShopZone
                    </h1>

                    <p>
                        ShopZone is a modern e-commerce
                        product catalog built using
                        HTML, CSS and JavaScript.
                    </p>

                    <p>
                        This project demonstrates
                        client-side routing, product
                        filtering, shopping cart
                        functionality and local data
                        persistence.
                    </p>

                    <p>
                        The application is responsive
                        and designed to work across
                        desktop, tablet and mobile
                        devices.
                    </p>

                    <a
                        href="#/products"
                        class="btn primary-btn"
                    >
                        Start Shopping
                    </a>

                </div>

            </div>

        </section>
    `;

}


/* =========================================
   LOCAL STORAGE
========================================= */

function saveCart() {

    localStorage.setItem(
        "shopzoneCart",
        JSON.stringify(cart)
    );

}


/* =========================================
   CART COUNT
========================================= */

function updateCartCount() {

    const count =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    document.getElementById(
        "cartCount"
    ).textContent = count;

}


/* =========================================
   ROUTE CHANGE
========================================= */

window.addEventListener(
    "hashchange",
    router
);


/* =========================================
   INITIALIZE
========================================= */

router();

updateCartCount();