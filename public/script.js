const products = [
    { image: "image-waffle.jpg", name: "Waffle", title: "Waffle with Berries", price: 6.50 },
    { image: "image-creme-brulee.jpg", name: "Crème Brûlée", title: "Vanilla Blue Crème", price: 11.50 },
    { image: "image-macaron.jpg", name: "Macaron", title: "Assorted Macarons", price: 7.40 },
    { image: "image-tiramisu.jpg", name: "Tiramisu", title: "Classic Tiramisu", price: 12.50 },
    { image: "image-baklava.jpg", name: "Baklava", title: "Pistachio Baklava", price: 4.50 },
    { image: "image-meringue.jpg", name: "Meringue", title: "Lemon Meringue Pie", price: 5.50 },
    { image: "image-cake.jpg", name: "Cake", title: "Red Velvet Cake", price: 5.00 },
    { image: "image-brownie.jpg", name: "Brownie", title: "Salted Caramel Brownie", price: 7.50 },
    { image: "image-panna-cotta.jpg", name: "Panna Cotta", title: "Vanilla Panna Cotta", price: 8.50 }
  ];
  
  const productContainer = document.querySelector(".product-container");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalDisplay = document.getElementById("cart-total");
  const confirmBtn = document.getElementById("confirm-btn");
  const thankYouMsg = document.getElementById("thank-you-msg");
  
  let cart = [];
  
  productContainer.innerHTML = products.map((product, index) => `
    <div class="bg-white rounded-2xl shadow p-4 flex flex-col items-center">
      <img src="${product.image}" class="w-64 h-48 object-cover rounded-xl mb-4" alt="${product.name}">
      <h2 class="font-bold text-lg text-center">${product.title}</h2>
      <h3 class="text-sm text-gray-600 mb-2">${product.name}</h3>
      <p class="font-semibold mb-4">$${product.price.toFixed(2)}</p>
      <button 
        class="add-to-cart text-white bg-orange-600 px-4 py-2 rounded-full hover:bg-orange-700 transition" 
        data-index="${index}">
        Add to Cart
      </button>
    </div>
  `).join('');
  
  function updateCartDisplay() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
  
    cart.forEach((item, index) => {
      total += item.price;
      cartItemsContainer.innerHTML += `
        <div class="flex justify-between items-center bg-slate-100 p-3 rounded-md">
          <div>
            <p class="font-semibold">${item.title}</p>
            <p class="text-sm text-gray-600"> ${item.price.toFixed(2)}</p>
          </div>
          <button onclick="removeFromCart(${index})" class="text-orange-600 text-xl hover:text-orange-700">
            <i class='bx bx-trash'></i>
          </button>
        </div>
      `;
    });
  
    cartTotalDisplay.textContent = total.toFixed(2);
  }
  
  function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
  }
  
  // Add to Cart
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      cart.push(products[index]);
      updateCartDisplay();
    });
  });
  
 

  