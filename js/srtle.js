const products = [
  {
    image: "../img/airpods.jpg",
    name: "Airpods",
    price: 300,
  },
  {
    image: "../img/head_airpods.webp",
    name: "Apple Vision",
    price: 1200,
  },
  {
    image: "../img/images.jpg",
    name: "Headphone",
    price: 630,
  },
  {
    image: "../img/iphone.webp",
    name: "Iphone 17 Orange",
    price: 1380,
  },
  {
    image: "../img/keyboard.jpg",
    name: "Game Keyboard",
    price: 80,
  },
  {
    image: "../img/leptop.jpg",
    name: "Laptop Predator",
    price: 2500,
  },
  {
    image: "../img/macbook_m4.jpg",
    name: "Mackbook Pro M5",
    price: 2920,
  },
  {
    image: "../img/mouse.jpg",
    name: "Magic Mouse",
    price: 120,
  },
  {
    image: "../img/images.jpg",
    name: "Smartwatch Android",
    price: 770,
  },
];

const shop = document.getElementById("shop");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const cardlist = document.getElementById("cardlist");
const cards = document.getElementById("cards");
const countProduct = document.getElementById("count-product");
const totalPriceEl = document.getElementById("totalPrice");
const clearAll = document.getElementById("clear-all");

let cart = [];

// Ekranga chiqarish
products.forEach((product) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
                    <img src=${product.image} alt="">
                    <div class="card-content">
                        <h2>${product.name}</h2>
                        <p>${product.price}$</p>
                        <button>Buy</button>
                    </div>
  `;
  card
    .querySelector("button")
    .addEventListener("click", () => addProduct(product));
  cards.appendChild(card);
});

// addCard (mahsulotlarni qo'shish)

function addProduct(product) {
  cart.push(product);
  updateProduct();
}

// updateProduct
function updateProduct() {
  countProduct.textContent = cart.length;
  cardlist.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "card-item";

    li.innerHTML = `
                    <img src=${item.image} alt="">
                    <h3>${item.name}</h3>
                    <span>${item.price}$</span>
                    <button>🗑</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
    cart.splice(index, 1);  
    updateProduct();
    if (cart.length === 0) {
      modal.style.display = "none"
    }       
}); 

    clearAll.addEventListener("click", () => {
      cardlist.innerHTML = "";
      if (cardlist.innerHTML === "") {
        cart.length = 0;
        countProduct.textContent = cart.length;
      }
      modal.style.display = "none";
    });
    cardlist.appendChild(li);
  });
}

shop.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

updateProduct();