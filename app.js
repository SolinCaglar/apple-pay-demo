document.addEventListener("DOMContentLoaded", () => {
    // Render products
    renderProducts();

    // Initial cart UI
    updateCartUI();

    // Cart toggle
    document.getElementById("cartIcon").addEventListener("click", openCart);
    document.getElementById("closeCart").addEventListener("click", closeCartSidebar);
    document.getElementById("cartOverlay").addEventListener("click", closeCartSidebar);

    // Checkout
    document.getElementById("checkoutBtn").addEventListener("click", showCheckout);
    document.getElementById("backToShop").addEventListener("click", showProducts);

    // Apple Pay
    document.getElementById("applePayBtn").addEventListener("click", openApplePayModal);
    document.getElementById("confirmPayBtn").addEventListener("click", simulateAuthentication);
    document.getElementById("cancelPayBtn").addEventListener("click", closeApplePayModal);

    // Card payment
    document.getElementById("payCardBtn").addEventListener("click", processCardPayment);
    document.getElementById("cardNumber").addEventListener("input", formatCardNumber);
    document.getElementById("expiry").addEventListener("input", formatExpiry);

    // Continue shopping after success
    document.getElementById("continueBtn").addEventListener("click", showProducts);

    // Close modal on overlay click
    document.getElementById("applePayModal").addEventListener("click", (e) => {
        if (e.target === e.currentTarget) closeApplePayModal();
    });
});
