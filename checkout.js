function showCheckout() {
    closeCartSidebar();
    document.getElementById("productsSection").style.display = "none";
    document.getElementById("checkoutSection").style.display = "block";
    document.getElementById("successSection").style.display = "none";
    updateCheckoutSummary();
    window.scrollTo(0, 0);
}

function showProducts() {
    document.getElementById("productsSection").style.display = "block";
    document.getElementById("checkoutSection").style.display = "none";
    document.getElementById("successSection").style.display = "none";
    window.scrollTo(0, 0);
}

function updateCheckoutSummary() {
    const itemsEl = document.getElementById("checkoutItems");
    const subtotal = getCartTotal();
    const tax = subtotal * 0.20;
    const total = subtotal + tax;

    itemsEl.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}" class="checkout-item-img">
            <div class="checkout-item-info">
                <span class="checkout-item-name">${item.name}</span>
                <span class="checkout-item-qty">Qty: ${item.qty}</span>
            </div>
            <span class="checkout-item-price">&pound;${(item.price * item.qty).toFixed(2)}</span>
        </div>
    `).join("");

    document.getElementById("subtotal").textContent = "\u00A3" + subtotal.toFixed(2);
    document.getElementById("tax").textContent = "\u00A3" + tax.toFixed(2);
    document.getElementById("orderTotal").textContent = "\u00A3" + total.toFixed(2);
    document.getElementById("cardPayAmount").textContent = total.toFixed(2);
    document.getElementById("modalAmount").textContent = "\u00A3" + total.toFixed(2);
}

function openApplePayModal() {
    document.getElementById("applePayModal").classList.add("active");
    document.getElementById("fingerprintIcon").classList.remove("authenticated");
    document.querySelector(".auth-text").textContent = "Confirm with Touch ID";
    document.getElementById("confirmPayBtn").textContent = "Authenticate";
    document.getElementById("confirmPayBtn").disabled = false;
}

function closeApplePayModal() {
    document.getElementById("applePayModal").classList.remove("active");
}

function simulateAuthentication() {
    const btn = document.getElementById("confirmPayBtn");
    const icon = document.getElementById("fingerprintIcon");
    const authText = document.querySelector(".auth-text");

    btn.disabled = true;
    btn.textContent = "Verifying...";
    authText.textContent = "Authenticating...";

    setTimeout(() => {
        icon.classList.add("authenticated");
        authText.textContent = "Payment Authorised";
        btn.textContent = "Done";

        setTimeout(() => {
            closeApplePayModal();
            showSuccess("Apple Pay");
        }, 800);
    }, 1500);
}

function processCardPayment() {
    const fields = ["cardName", "cardNumber", "expiry", "cvv"];
    let valid = true;
    fields.forEach(id => {
        const el = document.getElementById(id);
        if (!el.value.trim()) {
            el.style.borderColor = "#ff3b30";
            valid = false;
        } else {
            el.style.borderColor = "#d2d2d7";
        }
    });

    if (!valid) return;

    const btn = document.getElementById("payCardBtn");
    btn.disabled = true;
    btn.textContent = "Processing...";

    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = 'Pay &pound;<span id="cardPayAmount">' + (getCartTotal() * 1.20).toFixed(2) + '</span>';
        showSuccess("Visa ending in " + document.getElementById("cardNumber").value.slice(-4));
    }, 2000);
}

function showSuccess(method) {
    const total = getCartTotal() * 1.20;
    const orderNum = "#PAY-" + String(Math.floor(100000 + Math.random() * 900000));
    const txnId = "TXN-" + String(Math.floor(100000 + Math.random() * 900000));

    document.getElementById("successAmount").textContent = "\u00A3" + total.toFixed(2);
    document.getElementById("orderNumber").textContent = orderNum;
    document.getElementById("paymentMethod").textContent = method;
    document.getElementById("transactionId").textContent = txnId;

    document.getElementById("checkoutSection").style.display = "none";
    document.getElementById("successSection").style.display = "flex";
    window.scrollTo(0, 0);

    // Clear cart
    cart = [];
    updateCartUI();
}

// Card number formatting
function formatCardNumber(e) {
    let val = e.target.value.replace(/\D/g, "");
    val = val.match(/.{1,4}/g)?.join(" ") || val;
    e.target.value = val;
}

// Expiry formatting
function formatExpiry(e) {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length >= 2) {
        val = val.slice(0, 2) + "/" + val.slice(2);
    }
    e.target.value = val;
}
