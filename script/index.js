import { product } from "../data/product.js";

const quantity = document.querySelector('.quantity')
let cartCountHMTL = document.querySelector('.cart-count')
let quantityHTML = 0;
quantity.textContent = quantityHTML;


let cart = [{
    productId: '1',
    quantity: 0
}]

if (quantity.textContent === '0') {
    document.querySelector('.add-to-cart-button').disabled = true;
}

document.querySelector('.add-quantity').addEventListener('click', (e) => {
    if (e.target.closest('.minus')) {
        if (quantityHTML !== 0) {
            quantityHTML -= 1;
        }
    } else if (e.target.closest('.plus')) {
        quantityHTML += 1;
        document.querySelector('.add-to-cart-button').disabled = false;
    }

    quantity.textContent = quantityHTML;
})


// if (quantity.textContent === '0') {
//     document.querySelector('.add-to-cart-button').disabled = true;
// } else {
//     document.querySelector('.add-to-cart-button').disabled = false;
// }

if (cart[0].quantity === 0) {
    cartCountHMTL.style.display = 'none'
} else {
    cartCountHMTL.style.display = 'flex'
    cartCountHMTL.textContent = cart[0].quantity
}



// add to cart
document.querySelector('.add-to-cart-button').addEventListener('click', () => {
    const productId = document.querySelector('.add-to-cart-button').dataset.productId;

    let matchingItem;
    // check if id already exist in cart
    cart.forEach((item) => {
        if (productId === item.productId) {
            matchingItem = item
        }
    })

    if (matchingItem) {
        matchingItem.quantity += Number(quantityHTML)
    } else {
        cart.push({
            productId,
            quantity: Number(quantityHTML)
        })
    }

    if (cart[0].quantity === 0) {
        cartCountHMTL.style.display = 'none'
    } else {
        cartCountHMTL.style.display = 'flex'
        cartCountHMTL.textContent = cart[0].quantity
    }

    renderCartItems();
    showNotif();

})

// image carousel
const slides = document.querySelectorAll('.selected-image')
let currentIndex = 0;
// / make the thumbnail images change the main image when clicked
document.querySelector('.thumbnails-container')
    .addEventListener('click', (e) => {
        if (e.target.closest('.thumbnail-image')) {
            const id = e.target.closest('.thumbnail-image').dataset.id;
            currentIndex = (id - 1) % slides.length;

            document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active-overlay'))

            e.target.closest('.thumbnails-content')
                .querySelector('.overlay')
                .classList.add('active-overlay')

            carousel(currentIndex);
        }
    })

function carousel(index) {
    document.querySelectorAll('.selected-image')
    slides.forEach((image, i) => {
        image.classList.remove('active');
        if (i === index) {
            image.classList.add('active');
        }
    })
}

carousel(0);
const imgContainer = document.querySelector('.image-container');

imgContainer.querySelector('.btn-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;

    document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active-overlay'))

    document.querySelector(`.thumbnail-image[data-id='${currentIndex + 1}']`)
        .closest('.thumbnails-content')
        .querySelector('.overlay')
        .classList.add('active-overlay')

    carousel(currentIndex);
})


imgContainer.querySelector('.btn-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;

    document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active-overlay'))

    document.querySelector(`.thumbnail-image[data-id='${currentIndex + 1}']`)
        .closest('.thumbnails-content')
        .querySelector('.overlay')
        .classList.add('active-overlay')

    carousel(currentIndex);
})




//open modal
const modal = document.querySelector('.modal')
slides.forEach(slide => {
    slide.addEventListener('click', () => {
        modal.style.display = 'flex'
        carouselModal(0);
    });
})
//close modal
modal.addEventListener('click', (e) => {
    if (e.target.closest('.close') || e.target === modal) {
        modal.style.display = 'none'
    }
})

// image carousel
const modalSlides = document.querySelectorAll('.modal-selected-image')
let mocalCurrentIndex = 0;
// / make the thumbnail images change the main image when clicked
document.querySelector('.modal-thumbnails-container')
    .addEventListener('click', (e) => {
        if (e.target.closest('.modal-thumbnail-image')) {
            const id = e.target.closest('.modal-thumbnail-image').dataset.id;
            mocalCurrentIndex = (id - 1) % modalSlides.length;

            document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('modal-active-overlay'))

            e.target.closest('.modal-thumbnails-content')
                .querySelector('.modal-overlay')
                .classList.add('modal-active-overlay')

            carouselModal(mocalCurrentIndex);
        }

    })

function carouselModal(index) {
    document.querySelectorAll('.modal-selected-image')
    modalSlides.forEach((image, i) => {
        image.classList.remove('active');
        if (i === index) {
            image.classList.add('active');
        }
    })
}

modal.querySelector('.js-btn-prev').addEventListener('click', () => {
    mocalCurrentIndex = (mocalCurrentIndex - 1 + modalSlides.length) % modalSlides.length;
    document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('modal-active-overlay'))

    document.querySelector(`.modal-thumbnail-image[data-id='${mocalCurrentIndex + 1}']`)
        .closest('.modal-thumbnails-content')
        .querySelector('.modal-overlay')
        .classList.add('modal-active-overlay')


    carouselModal(mocalCurrentIndex);

})
modal.querySelector('.js-btn-next').addEventListener('click', () => {
    mocalCurrentIndex = (mocalCurrentIndex + 1) % modalSlides.length;
    document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('modal-active-overlay'))

    document.querySelector(`.modal-thumbnail-image[data-id='${mocalCurrentIndex + 1}']`)
        .closest('.modal-thumbnails-content')
        .querySelector('.modal-overlay')
        .classList.add('modal-active-overlay')

    carouselModal(mocalCurrentIndex);
})


// show notif when added to cart
const notif = document.querySelector('.notif');

function showNotif() {
    notif.style.display = 'flex';
    setTimeout(() => {
        notif.style.display = 'none';
    }, 2000);
}


// show cart items
const cartBtn = document.querySelector('.cart');
const cartItemsContainer = document.querySelector('.cart-container');
const cartItem = document.querySelector('.cart-item');

cartBtn.addEventListener('click', () => {
    cartItemsContainer.classList.toggle('show');
    renderCartItems();
})

let totalPrice = 0
let cartHTML = '';
function renderCartItems() {
    if (cart[0].quantity === 0) {
        cartItem.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`
        return;
    }

    const productData = product.find(p => p.id === cart[0].productId)

    totalPrice = ((productData.priceCents / 100) * cart[0].quantity).toFixed(2);

    cartHTML = `
        <div class="cart-item-content">
        <img class="cart-thumbnail" src="./images/image-product-1-thumbnail.jpg" alt="">
        <div class="cart-item-details">
            <p>Fall Limited Edition Sneakers</p>
            <p>$${(productData.priceCents / 100).toFixed(2)} x ${cart[0].quantity} <strong>$${(computeTotalWithDiscount(productData.priceCents, cart[0].quantity)).toFixed(2)}</strong></p>
            <small><em>50% off has been applied</em></small>
        </div>
        <button class="cart-delete-item" ><img src="./images/icon-delete.svg" alt=""></button>
        </div>
        <button class="checkout-btn">Checkout</button>
    `

    cartItem.innerHTML = cartHTML;
}


function computeTotalWithDiscount(product, quantity) {
    let price = product / 100;

    if (quantity > 1) {
        return (price * 0.5) + ((quantity - 1) * price);
        // (250 * 0.5) + ((3 - 1) * 250);

    } else {
        return price * 0.5
    }
}

cartItem.addEventListener('click', (e) => {
    if (e.target.closest('.cart-delete-item')) {
        deleteCartItem();
    }
})

function deleteCartItem() {
    cart = [{
        productId: '1',
        quantity: 0
    }]
    quantityHTML = 0;
    quantity.textContent = quantityHTML;
    cartItem.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`
    cartCountHMTL.style.display = 'none'

    document.querySelector('.add-to-cart-button').disabled = true;
}


