document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));

  if (!product) {
    document.querySelector("main").innerHTML = "<p>Product not found.</p>";
    return;
  }

  document.getElementById("productImage").src = product.image;
  document.getElementById("productImage").alt = product.name;
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productPrice").textContent = product.price;

  const quantityInput = document.getElementById("quantityValue");
  const decreaseBtn = document.getElementById("decreaseBtn");
  const increaseBtn = document.getElementById("increaseBtn");
  const addToCartBtn = document.getElementById("addToCartBtn");
  const orderNowBtn = document.getElementById("orderNowBtn");

  increaseBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantityInput.value);
    if (currentQty < 99) {
      quantityInput.value = currentQty + 1;
    }
  });

  decreaseBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantityInput.value);
    if (currentQty > 1) {
      quantityInput.value = currentQty - 1;
    }
  });

  addToCartBtn.addEventListener("click", () => {
    const qty = parseInt(quantityInput.value);
    const productWithQty = { ...product, quantity: qty };
    const cart = JSON.parse(localStorage.getItem("cart")) || [];


    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += qty;
    } else {

      cart.push(productWithQty);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${qty} "${product.name}" added to cart.`);
  });


  orderNowBtn.addEventListener("click", () => {
    const qty = parseInt(quantityInput.value);
    alert(`Order placed for ${qty} "${product.name}". Thank you!`);
  });
});
