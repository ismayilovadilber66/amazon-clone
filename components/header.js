import { cart, updateCartQuantityDOM } from "../data/cart.js";

export function initHeader() {
  const headerContainer = document.querySelector(".js-header");

  if (headerContainer) {
    headerContainer.innerHTML = renderHeader();
    handleMenu();
  }
  updateCartQuantityDOM();
}

function handleMenu() {
  const toggleBtn = document.querySelector(".js-toggle");
  const headerElement = document.querySelector(".js-header");

  if (!toggleBtn || !headerElement) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = headerElement.classList.toggle("header--is-open");
    toggleBtn.setAttribute("aria-expanded", isOpen);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 670) {
      headerElement.classList.remove("header--is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

function renderHeader() {
  const totalQuantity = cart.reduce(
    (acc, current) => acc + current.quantity,
    0,
  );

  const params = new URLSearchParams(window.location.search);
  const currentSearch = (params.get("search") || "").replace(/"/g, "&quot;");

  const html = `
   <div class="logo header__logo">

      <a href="amazon.html" class="logo__link">
        <img src="images/amazon-logo-white.png" alt="Amazon Logo" class="logo__img logo__img--desktop">
      </a>

      <a href="amazon.html" class="logo__link">
        <img src="images/amazon-mobile-logo-white.png" alt="Amazon Logo" class="logo__img logo__img--mobile">
      </a>
    </div>

    <form class="search-bar header__search" action="amazon.html" method="GET">
    
      <input type="text" name="search" placeholder="Search" class="search-bar__input" value="${currentSearch}" autocomplete="off">

      <button type="submit" class="search-bar__button">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>
    </form>

  
    <nav class="header__nav nav__desktop">
      <ul class="nav__desktop__list">
        <li>
          <a href="orders.html" class="nav__desktop__link">

            <span class="nav__desktop__text-1">
              Returns
            </span>

            <span class="nav__desktop__text-2">
              &amp; Orders
            </span>
            
          </a>
        </li>

        <li>
          <a href="checkout.html" class="nav__desktop__cart">
           <i class="fa-solid fa-cart-shopping"></i>
            <span class="nav__desktop__cart-count">
              ${totalQuantity}
            </span>
            <span class="nav__desktop__cart-text">
              Cart
            </span>
          </a>
        </li>
      </ul>
    </nav>

    <button class="header__burger burger-btn js-toggle" aria-label="Menu">
      <i class="fa-solid fa-bars"></i> 
    </button>
    
  
    <div class="mobile-menu js-mobile-menu">
      <nav class="mobile-menu__nav">
        <ul class="mobile-menu__list">
          <li>
            <a href="orders.html" class="mobile-menu__link">
              Returns &amp; Orders
            </a>
          </li>

          <li>
            <a href="checkout.html" class="mobile-menu__link">
              Cart <span class="mobile-menu__count">(${totalQuantity})</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  `;
  return html;
}
