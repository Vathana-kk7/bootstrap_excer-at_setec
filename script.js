import { products } from "./products.js";
const scrollContainer = document.querySelector(".category-scroll");
const productGrid = document.querySelector(".product-grid");
const btnLeft = document.querySelector(".btn-left");
const btnRight = document.querySelector(".btn-right");
const STEP = 160;

// Arrow button scroll
btnLeft.addEventListener("click", () => {
  scrollContainer.scrollBy({ left: -STEP, behavior: "smooth" });
  setTimeout(updateArrows, 350);
});

btnRight.addEventListener("click", () => {
  scrollContainer.scrollBy({ left: STEP, behavior: "smooth" });
  setTimeout(updateArrows, 350);
});

// Disable arrows at scroll edges
function updateArrows() {
  const atStart = scrollContainer.scrollLeft <= 0;
  const atEnd =
    scrollContainer.scrollLeft + scrollContainer.clientWidth >=
    scrollContainer.scrollWidth - 1;

  btnLeft.disabled = atStart;
  btnRight.disabled = atEnd;
}

scrollContainer.addEventListener("scroll", updateArrows);
updateArrows(); // run once on load

// Active category + scroll into view
document.querySelectorAll(".category-item").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();
    document.querySelectorAll(".category-item")
      .forEach(i => i.classList.remove("active"));

    item.classList.add("active");

    // Scroll the clicked item into view smoothly
    item.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  });
});


const showproducts=(proData)=>{
  let cart="";
  proData.forEach((value)=>{
    cart+=`
        <div class="card" style="width:18rem">

      <img src="${value.image}" class="card-img-top">

      <div class="card-body">

         <p>${value.name}</p>

         <div class="d-flex justify-content-between">

            <div
             class="icon-box orderBtn"
             onclick="addtocart(${value.id})">

             <i class="bi bi-cart-plus-fill"></i>

            </div>

         </div>

      </div>

   </div>
    `;
  })
  productGrid.innerHTML=cart;
}
showproducts(products);

//Filter products Pro
const search=document.getElementById("search");
search.addEventListener("input",(e)=>{
  e.preventDefault();
  const filter=products.filter((item)=>
    item.name.toLowerCase().includes(search.value.toLowerCase())
  )
  showproducts(filter);
})




const cartIcon = document.querySelector(".cart-icons");

productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".orderBtn");

    if(!btn) return;
    btn.classList.remove("animation-cart");
    void btn.offsetWidth;

    cartIcon.classList.remove("animation-cart");
    void cartIcon.offsetWidth;
    cartIcon.classList.add("animation-cart");
});




//show cart overlay pro
const cartshop=document.getElementById("cartIcon");
const cartSidebar=document.getElementById("cartSidebar");
const overla = document.getElementById("overlay");
cartshop.addEventListener("click",()=>{
  cartSidebar.classList.toggle("open");
})
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("closeCart");
closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});















let carts = JSON.parse(localStorage.getItem("carts")) || [];




const cartItems = document.getElementById("cartItems");
localStorage.setItem("carts", JSON.stringify(carts));

const showcarts = (cartsarrey) => {
  let cartlist = "";
  cartsarrey.forEach((value) => {
    cartlist += `
        <div class="cart-item">
                <img src="${value.image}" alt="${
      value.name
    }" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${value.name}</div>
                    
                    <div class="quantity-controls">
                        <button class="quantity-btn" >
                          <i class="fas fa-minus"></i>
                      </button>
                      <span class="quantity"></span>
                     
                      <button class="remove-btn" onclick="removeCart(${value.id})">
                          <i class="fas fa-trash"></i>
                      </button>
                    </div>
                </div>
                <div class="cart-item-total">
                    $${(value.price * value.quantity).toFixed(2)}
                </div>
            </div>
        
    `;
  });
  cartItems.innerHTML = cartlist;
};
showcarts(carts);

localStorage.setItem("carts", JSON.stringify(carts));
window.addtocart = (id) => {
  const product = products.find((value) => value.id == id);
  const checkifAlreadyExist = carts.find((value) => value.id == id);
  if (checkifAlreadyExist == undefined) {
    carts.push({ ...product, quantity: 1 });
    localStorage.setItem("carts", JSON.stringify(carts));
  } else {
    const cartAfterUpdateQTY = carts.map((value) =>
      value.id == id ? { ...value, quantity: value.quantity + 1 } : value
    );
    carts = cartAfterUpdateQTY;
    localStorage.setItem("carts", JSON.stringify(carts));
  }
  showcarts(carts);
};

window.removeCart = (id) => {

  carts = carts.filter(
    item => item.id !== id
  );

  localStorage.setItem(
    "carts",
    JSON.stringify(carts)
  );

  showcarts(carts);

};