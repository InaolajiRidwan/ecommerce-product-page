const mobileToggle = document.querySelector("#mobile-toggle");
const mobileOverlay = document.querySelector("#mobile-overlay");
const mobileMenu = document.querySelector("#mobile-menu");
const menuClose = document.querySelector("#menu-close");
const links = mobileMenu.querySelectorAll("a");
const desktopMenu = document.querySelector("#desktop-menu");
const allDesktopLink = desktopMenu.querySelectorAll("a");
const mainImage = document.querySelector("#main-image");
const thumbnail = document.querySelectorAll(".thumbnail");
const cartButtons = document.querySelectorAll(
  "#cart-button-desktop, #cart-button-mobile",
);
const cart = document.querySelector("#cart");
const addToCartBtn = document.querySelector("#add-to-cart");
const quantityEl = document.querySelector("#quantity");
const cartContent = document.querySelector("#cart-content");
const increase = document.querySelector("#increase");
const decrease = document.querySelector("#decrease");

const bodyOverlay = document.querySelector("#body-overlay");
const popupImage = document.querySelector("#popup-image");
const closePopup = document.querySelector("#close-popup");
const popupThumbnails = document.querySelectorAll(".popup-thumbnail");
const prevImage = document.querySelector("#prev-image");
const nextImage = document.querySelector("#next-image");

const images = [
  "/images/image-product-1.jpg",
  "/images/image-product-2.jpg",
  "/images/image-product-3.jpg",
  "/images/image-product-4.jpg",
];

let currentImage = 0;
let quantity = 0;
let cartQuantity = 0;

const cartBadges = [];

cartButtons.forEach((button) => {
  button.classList.add("relative");

  const badge = document.createElement("span");

  badge.className =
    "hidden absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold px-1.5 rounded-full";

  badge.textContent = "0";

  button.appendChild(badge);
  cartBadges.push(badge);
});

function updateCartBadge() {
  cartBadges.forEach((badge) => {
    badge.textContent = cartQuantity;
    badge.classList.toggle("hidden", cartQuantity === 0);
  });
}

function toggleMenu(isOpen) {
  mobileToggle.classList.toggle("hidden", isOpen);
  mobileOverlay.classList.toggle("hidden", !isOpen);
  mobileMenu.classList.toggle("-translate-x-full", !isOpen);
  mobileMenu.classList.toggle("invisible", !isOpen);
  mobileMenu.toggleAttribute("inert", !isOpen);
  mobileToggle.setAttribute("aria-expanded", isOpen);
}

mobileToggle.addEventListener("click", () => {
  toggleMenu(true);
  cart.classList.add("hidden");
});

menuClose.addEventListener("click", () => {
  toggleMenu(false);
  cart.classList.add("hidden");
});

mobileOverlay.addEventListener("click", () => {
  toggleMenu(false);
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    toggleMenu(false);
    cart.classList.add("hidden");
  });
});

allDesktopLink.forEach((link) => {
  link.addEventListener("click", () => {
    allDesktopLink.forEach((item) => {
      item.classList.remove("border-b-2", "border-orange-500", "pb-10.5");
    });

    link.classList.add("border-b-2", "border-orange-500", "pb-10.5");
  });
});

thumbnail.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    thumbnail.forEach((item) => {
      item.classList.remove("border-2", "border-orange-500", "opacity-50");
    });

    thumb.classList.add("border-2", "border-orange-500", "opacity-50");

    mainImage.src = thumb.dataset.image;
    currentImage = images.indexOf(thumb.dataset.image);
    console.log(currentImage);
  });
});

cartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    cart.classList.toggle("hidden");
    toggleMenu(false);
  });
});

increase.addEventListener("click", () => {
  quantity++;
  quantityEl.textContent = quantity;
});

decrease.addEventListener("click", () => {
  quantity = Math.max(0, quantity - 1);
  quantityEl.textContent = quantity;
});

function renderCart() {
  updateCartBadge();

  if (cartQuantity === 0) {
    cartContent.innerHTML = `
      <p class="text-gray-500 text-center py-8">
        Your cart is empty.
      </p>
    `;
    return;
  }

  cartContent.innerHTML = `
    <div class="flex flex-col gap-4">
      <div class="flex items-center gap-3">
        <img
          src="/images/image-product-1-thumbnail.jpg"
          class="w-12 h-12 rounded-md"
          alt=""
        />

        <div class="flex-1 text-sm text-gray-500">
          <p>Fall Limited Edition Sneakers</p>
          <p>
            $125.00 × ${cartQuantity}
            <span class="font-bold text-black">
              $${(125 * cartQuantity).toFixed(2)}
            </span>
          </p>
        </div>

        <button id="delete-cart" aria-label="Remove product">
          <img src="/images/icon-delete.svg" alt="" />
        </button>
      </div>

      <button
        class="bg-Orange-primary hover:bg-orange-400 text-black font-bold py-3 rounded-xl w-full"
      >
        Checkout
      </button>
    </div>
  `;
}

addToCartBtn.addEventListener("click", () => {
  if (quantity === 0) return;

  cartQuantity += quantity;
  quantity = 0;
  quantityEl.textContent = quantity;

  renderCart();
  cart.classList.remove("hidden");
});

cartContent.addEventListener("click", (e) => {
  const deleteButton = e.target.closest("#delete-cart");

  if (!deleteButton) return;

  cartQuantity = 0;
  renderCart();
});

function updatePopupThumbnails() {
  popupThumbnails.forEach((thumb) => {
    thumb.classList.remove("border-2", "border-orange-500", "opacity-50");

    if (thumb.dataset.image === images[currentImage]) {
      thumb.classList.add("border-2", "border-orange-500", "opacity-50");
    }
  });
}

mainImage.addEventListener("click", () => {
  if (window.innerWidth < 768) return;

  currentImage = images.indexOf(mainImage.getAttribute("src"));

  if (currentImage === -1) currentImage = 0;

  popupImage.src = images[currentImage];

  updatePopupThumbnails();

  bodyOverlay.classList.remove("hidden");
  bodyOverlay.classList.add("flex");
});

nextImage.addEventListener("click", () => {
  currentImage = (currentImage + 1) % images.length;

  popupImage.src = images[currentImage];
  mainImage.src = images[currentImage];

  updatePopupThumbnails();
});

prevImage.addEventListener("click", () => {
  currentImage = (currentImage - 1 + images.length) % images.length;

  popupImage.src = images[currentImage];
  mainImage.src = images[currentImage];

  updatePopupThumbnails();
});

popupThumbnails.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    currentImage = images.indexOf(thumb.dataset.image);

    popupImage.src = images[currentImage];
    mainImage.src = images[currentImage];

    updatePopupThumbnails();
  });
});

closePopup.addEventListener("click", () => {
  bodyOverlay.classList.add("hidden");
  bodyOverlay.classList.remove("flex");
});

bodyOverlay.addEventListener("click", (e) => {
  if (e.target === bodyOverlay) {
    bodyOverlay.classList.add("hidden");
    bodyOverlay.classList.remove("flex");
  }
});

renderCart();
toggleMenu(false);
