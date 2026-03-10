const products = [
    {
        id: 1,
        name: "AirPods Pro",
        price: 249.00,
        image: "https://placehold.co/300x300/f5f5f7/333?text=AirPods+Pro",
        category: "Audio"
    },
    {
        id: 2,
        name: "MacBook Air M3",
        price: 1099.00,
        image: "https://placehold.co/300x300/f5f5f7/333?text=MacBook+Air",
        category: "Laptops"
    },
    {
        id: 3,
        name: "iPhone 16 Pro",
        price: 999.00,
        image: "https://placehold.co/300x300/f5f5f7/333?text=iPhone+16+Pro",
        category: "Phones"
    },
    {
        id: 4,
        name: "Apple Watch Ultra",
        price: 799.00,
        image: "https://placehold.co/300x300/f5f5f7/333?text=Watch+Ultra",
        category: "Wearables"
    },
    {
        id: 5,
        name: "iPad Pro 13\"",
        price: 1299.00,
        image: "https://placehold.co/300x300/f5f5f7/333?text=iPad+Pro",
        category: "Tablets"
    },
    {
        id: 6,
        name: "HomePod mini",
        price: 99.00,
        image: "https://placehold.co/300x300/f5f5f7/333?text=HomePod+mini",
        category: "Audio"
    }
];

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = products.map(p => `
        <div class="product-card" data-id="${p.id}">
            <div class="product-image">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="product-info">
                <span class="product-category">${p.category}</span>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-price">&pound;${p.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join("");
}
