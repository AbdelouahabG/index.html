let cartCount = 0;
function addToCart() {
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
}

window.onload = async function () {
  // Demande le nom de l'utilisateur
  const username = prompt("Entrez votre nom :");
  if (username) {
    document.getElementById("username").textContent = username;
  }

  // Chargement des produits
  const productGrid = document.getElementById("product-grid");
  const res = await fetch("products.json");
  const staticProducts = await res.json();
  const addedProducts = JSON.parse(localStorage.getItem("products")) || [];
  const allProducts = [...staticProducts, ...addedProducts];

  allProducts.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>${product.price}</p>
      <button onclick="addToCart()">Ajouter au panier</button>
    `;
    productGrid.appendChild(card);
  });

  // Initialisation du carousel
  initCarousel();
};

async function loadProducts() {
  try {
    const res = await fetch("products.json");
    const staticProducts = await res.json();
    console.log(staticProducts);
  } catch (error) {
    console.error("Erreur de chargement des produits :", error);
  }
}

// Appel de la fonction
loadProducts();

/* ----------------- CAROUSEL AUTOMATIQUE ----------------- */
function initCarousel() {
  const carouselContainer = document.querySelector(".carousel-container");
  const images = document.querySelectorAll(".carousel img");
  let index = 0;

  setInterval(() => {
    index = (index + 1) % images.length;
    carouselContainer.style.transform = `translateX(-${index * 100}%)`;
  }, 3000); // Change d'image toutes les 3 secondes
}

