import { deliveryOptions } from "../../data/deliveryOptions.js";

export function renderOrderSummaryHTML(matchingProduct, cartItem, dateString) {
  let cartSummaryHTML = "";

  cartSummaryHTML += `                                              
    <div class="delivery-card js-delivery-card">
      <h3 class="delivery-card__date js-delivery-card-date ">
        Delivery date: ${dateString}
      </h3>
      
      <div class="delivery-card__content">
        
        <div class="product-info">
          <div class="product-info__image-container">
            <img src="${matchingProduct.thumbnail}" alt="${matchingProduct.title}" class="product-info__image">
          </div>

          <div class="product-info__details">
            <p class="product-info__name">
              ${matchingProduct.title}
            </p>
            <p class="product-info__price">
              $${matchingProduct.price}
            </p>
            <div class="product-info__actions">
              <span class="product-info__quantity js-product-quantity">
                Quantity: <span class="js-quantity-value">${cartItem.quantity}</span> 
              </span>
              <button class="action-link product-info__button js-update-link" data-product-id="${matchingProduct.id}">
                Update
              </button>
              <button class="action-link product-info__button js-delete-link" data-product-id="${matchingProduct.id}">
                Delete
              </button>
            </div>
          </div>
        </div>

        <div class="delivery-options">
          <h3 class="delivery-options__title">
            Choose a delivery option:
          </h3>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
        </div>

      </div>
    </div>`;
  return cartSummaryHTML;
}

export function deliveryOptionsHTML(matchingProduct, cartItem) {
  let html = "";

  deliveryOptions.forEach((deliveryOption) => {
    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.days, "days");

    const dateString = deliveryDate.format("dddd, MMMM D");
    const priceString =
      deliveryOption.price === 0 ? "FREE" : `$${deliveryOption.price} -`;

    const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

    html += `
      <label class="delivery-option">
        <input type="radio" class="delivery-option__input js-delivery-option" data-delivery-option-id="${deliveryOption.id}" data-product-id="${matchingProduct.id}" name="delivery-${matchingProduct.id}" ${isChecked ? "checked" : ""}>
        <div class="delivery-option__content">
          <span class="delivery-option__date">
            ${dateString}
          </span>
          <span class="delivery-option__label">
            ${priceString} Shipping
          </span>
        </div>
      </label>
    `;
  });
  return html;
}
