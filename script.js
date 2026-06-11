
const scrollContainer = document.querySelector(".category-scroll");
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








const products = [
  { name: "Weekdays DEAL - Monday to Thursday", price: "$0.00", label: "Available Mon–Thu", image: "./image/1.jpg" },
  { name: "River Lobster Special", price: "$12.99", label: "Chef's Pick", image: "./image/1.jpg" },
  { name: "Signature Beer Bundle", price: "$5.00", label: "Best Seller", image: "./image/1.jpg" },
  { name: "Chef's Recommend Combo", price: "$8.50", label: "Limited Daily", image: "./image/1.jpg" },
];

const productContainer = document.querySelector(".product-grid");

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "card";
  card.style.width = "18rem";

  card.innerHTML = `
    <img src="${product.image}" class="card-img-top" alt="${product.name}">
    <div class="card-body">
      <p class="card-text fw-medium mb-2">${product.name}</p>
      <p class="fw-bold mb-3">${product.price}</p>
      <div class="d-flex justify-content-between align-items-center">
        <span class="text-muted" style="font-size: 13px;">${product.label}</span>
        <div class="icon-box">
          <i class="bi bi-cart-dash-fill fs-5"></i>
        </div>
      </div>
    </div>
  `;

  productContainer.appendChild(card);
});