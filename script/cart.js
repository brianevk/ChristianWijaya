document.addEventListener("DOMContentLoaded", () => {
    const cartContainer = document.getElementById("cartContainer");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        const price = parseInt(item.priceVal);
        const qty = parseInt(item.quantity);
        console.log(price)
        div.className = "cartItem";
        div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cartItemDetails">
            <h3>${item.name}</h3>
            <p>Price: Rp${(price * qty)}</p>
            <p>Quantity: ${qty}</p>
        </div>
        <button class="removeBtn" onclick="removeFromCart(${item.id})">Order</button>
        `;

        div.querySelector(".removeBtn").addEventListener("click", () => {
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            const updatedCart = cart.filter(cartItem => cartItem.id !== item.id);
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            div.remove();
            alert(`Order placed for ${qty} "${item.name}". Thank you!`);
        });
        cartContainer.appendChild(div);
    });
});