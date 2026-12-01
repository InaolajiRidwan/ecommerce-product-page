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
const deskTopPop = document.querySelector("#desktop-popup");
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

function toggleMenu(isOpen) {
  mobileToggle.classList.toggle("hidden", isOpen);
  mobileOverlay.classList.toggle("hidden", !isOpen);
  mobileMenu.classList.toggle("-translate-x-full", !isOpen);
}
mobileToggle.addEventListener("click", () => {
  toggleMenu(true);
  cart.classList.add("hidden");
});

menuClose.addEventListener("click", () => {
  toggleMenu(false);
  cart.classList.add("hidden");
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
  });
});

cartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cart.classList.toggle("hidden");
  });
});

increase.addEventListener("click", () => {
  quantity++;
  quantityEl.textContent = quantity;
  cartQuantity = quantity;
  renderCart();
});

decrease.addEventListener("click", () => {
  if (quantity > 0) {
    quantity--;
  }

  cartQuantity = quantity;

  quantityEl.textContent = quantity;
  renderCart();

  if (quantity === 0) {
    cart.classList.add("hidden");
    return;
  }
});

function renderCart() {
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

  cart.classList.remove("hidden");
});

cartContent.addEventListener("click", (e) => {
  const deleteButton = e.target.closest("#delete-cart");

  if (!deleteButton) return;

  cartQuantity = 0;

  renderCart();
});

mainImage.addEventListener("click", () => {
  if (window.innerWidth < 768) return;

  if (currentImage === -1) currentImage = 0;

  bodyOverlay.classList.remove("hidden");
  bodyOverlay.classList.add("flex");

  popupImage.src = mainImage.src;
});

nextImage.addEventListener("click", () => {
  currentImage = (currentImage + 1) % images.length;
  popupImage.src = images[currentImage];
});

prevImage.addEventListener("click", () => {
  currentImage = (currentImage - 1 + images.length) % images.length;

  popupImage.src = images[currentImage];
});

closePopup.addEventListener("click", () => {
  bodyOverlay.classList.add("hidden");
  bodyOverlay.classList.remove("flex");
});

popupThumbnails.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    popupThumbnails.forEach((item) => {
      item.classList.remove("border-2", "border-orange-500", "opacity-50");
    });
    thumb.classList.add("border-2", "border-orange-500", "opacity-50");
    popupImage.src = thumb.dataset.image;
  });
});
