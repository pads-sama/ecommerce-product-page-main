import { product } from "../data/product.js";


product.forEach(item => {
    let html = `
    <article class="image-container">
        <div class="product-image-container">
          <button class="btn-prev">
            <img src="./images/icon-previous.svg" alt="" />
          </button>
          <div class="main-image">
            <img src="./images/image-product-1.jpg" alt="image 1" />
          </div>
          <button class="btn-next">
            <img src="./images/icon-next.svg" alt="" />
          </button>
          <div class="thumbnails-container">
            <div class="thumbnails-content">
              <div class="overlay"></div>
              <img
                src="./images/image-product-1-thumbnail.jpg"
                alt="product-1 thumbnail"
              />
            </div>
            <div class="thumbnails-content">
              <div class="overlay"></div>
              <img
                src="./images/image-product-2-thumbnail.jpg"
                alt="product-1 thumbnail"
              />
            </div>
            <div class="thumbnails-content">
              <div class="overlay"></div>
              <img
                src="./images/image-product-3-thumbnail.jpg"
                alt="product-1 thumbnail"
              />
            </div>
            <div class="thumbnails-content">
              <div class="overlay"></div>
              <img
                src="./images/image-product-4-thumbnail.jpg"
                alt="product-1 thumbnail"
              />
            </div>
          </div>
        </div>
      </article>
      <article class="product-description">
        <h5 class="product-title">SNEAKER COMPANY</h5>
        <h1 class="product-name">${item.name}</h1>
        <p class="product-details">
          ${item.description}
        </p>
        <div class="product-price">
          <div>
            <span class="current-price">$${((item.priceCents * 0.5) / 100).toFixed(2)}</span>
            <span class="discount">50%</span>
          </div>
          <p class="original-price">$${((item.priceCents) / 100).toFixed(2)}</p>
        </div>
        <em id="stock-notice"></em>
        <div class="add-to-cart">
          <div class="add-quantity">
            <button id="add-quantity-button" class="minus">
              <img src="./images/icon-minus.svg" alt="minus icon" />
            </button>
            <span class="quantity"></span>
            <button id="add-quantity-button" class="plus">
              <img src="./images/icon-plus.svg" alt="plus icon" />
            </button>
          </div>
          <button class="add-to-cart-button" data-product-id='${item.id}'>
            <img
              src="./images/icon-cart.svg"
              alt="Cart Icon"
              class="add-to-cart-icon"
            />
            <span class="add-to-cart-text">Add to cart</span>
          </button>
        </div>
      </article>
    `
    document.querySelector('.container').innerHTML = html;
})

const quantity = document.querySelector('.quantity')
let quantityHTML = 0;
quantity.textContent = quantityHTML;

document.querySelector('.add-quantity').addEventListener('click', (e) => {
    if (e.target.closest('.minus')) {
        if (quantityHTML !== 0) {
            quantityHTML -= 1;
        }
    } else if (e.target.closest('.plus')) {
        quantityHTML += 1;
    }

    quantity.textContent = quantityHTML;
})
