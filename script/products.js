const products = [
    {
        "id": 1,
        "name": "Elegant White sweater",
        "price": "Rp.9.950.000",
        "image": "../asset/baju1.png",
        "priceVal": 9950000
    },
    {
        "id": 2,
        "name": "Stylish White Clothes",
        "price": "Rp.1.375.000",
        "image": "../asset/baju2.png",
        "priceVal": 1375000
    },
    {
        "id": 3,
        "name": "Casual Men Clothes",
        "price": "Rp.920.000",
        "image": "../asset/baju3.avif",
        "priceVal": 920000

    },
    {
        "id": 4,
        "name": "Men Blanket",
        "price": "Rp.350.000",
        "image": "../asset/baju4.jpeg",
        "priceVal": 350000
    },
    {
        "id": 5,
        "name": "Stylish White Jacket",
        "price": "Rp.2.000.000",
        "image": "../asset/baju5.jpeg",
        "priceVal": 2000000
    },
    {
        "id": 6,
        "name": "Duffle Coat",
        "price": "Rp.5.150.000",
        "image": "../asset/baju6.jpg",
        "priceVal": 5150000
    },
    {
        "id": 7,
        "name": "Stylish Green Jacket",
        "price": "Rp.900.000",
        "image": "../asset/baju7.jpeg",
        "priceVal": 900000
    },
    {
        "id": 8,
        "name": "Stylish Men Coat",
        "price": "Rp.40.000",
        "image": "../asset/baju8.jpeg",
        "priceVal": 40000
    },
    {
        "id": 9,
        "name": "Women Black Coat",
        "price": "Rp.1.300.000",
        "image": "../asset/baju9.jpeg",
        "priceVal": 1300000
    },
    {
        "id": 10,
        "name": "Elegant Coat",
        "price": "Rp.800.000",
        "image": "../asset/baju10.jpg",
        "priceVal": 800000
    },
]

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".productContainer");

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "productCard";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" />
            <h3>${product.name}</h3>
            <p>${product.price}</p>
        `;
        card.onclick = () => {

            localStorage.setItem("selectedProduct", JSON.stringify(product));
            window.location.href = "productInfo.html";
        };

        container.appendChild(card);
    });
});