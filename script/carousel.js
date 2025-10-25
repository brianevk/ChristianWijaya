const products = [
    {
        "id": 1,
        "name": "Elegant White sweater",
        "price": "Rp.9.950.000",
        "image": "../asset/baju1.png"
    },
    {
        "id": 2,
        "name": "Stylish White Clothes",
        "price": "Rp.1.375.000",
        "image": "../asset/baju2.png"
    },
    {
        "id": 3,
        "name": "Casual Men Clothes",
        "price": "Rp.920.000",
        "image": "../asset/baju3.avif"
    },
    {
        "id": 4,
        "name": "Men Blanket",
        "price": "Rp.350.000",
        "image": "../asset/baju4.jpeg"
    },
    {
        "id": 5,
        "name": "Stylish White Jacket",
        "price": "Rp.2.000.000",
        "image": "../asset/baju5.jpeg"
    },
    {
        "id": 6,
        "name": "Duffle Coat",
        "price": "Rp.5.150.000",
        "image": "../asset/baju6.jpg"
    },
    {
        "id": 7,
        "name": "Stylish Green Jacket",
        "price": "Rp.900.000",
        "image": "../asset/baju7.jpeg"
    },
    {
        "id": 8,
        "name": "Stylish Men Coat",
        "price": "Rp.40.000",
        "image": "../asset/baju8.jpeg"
    },
    {
        "id": 9,
        "name": "Women Black Coat",
        "price": "Rp.1.300.000",
        "image": "../asset/baju9.jpeg"
    },
    {
        "id": 10,
        "name": "Elegant Coat",
        "price": "Rp.800.000",
        "image": "../asset/baju10.jpg"
    }
]

document.addEventListener("DOMContentLoaded", () => {
    const img = document.querySelector(".carousel img");
    const productName = document.getElementById("productName");
    const productPrice = document.getElementById("productPrice");

    let currIndex = 0;

    function showProduct(index){
        const product = products[index];
        
        img.src = product.image;
        img.alt = product.name;
        productName.textContent = product.name;
        productPrice.textContent = product.price;
    }

    function nextProduct(){
        currIndex = (currIndex + 1) % products.length;
        showProduct(currIndex);
    }

    document.getElementById("nextBtn").addEventListener("click", nextProduct);
    document.getElementById("prevBtn").addEventListener("click", () => {
        currIndex = (currIndex - 1 + products.length) % products.length;
        showProduct(currIndex);
    });

    showProduct(currIndex); 

    setInterval(nextProduct, 4000); 
});
