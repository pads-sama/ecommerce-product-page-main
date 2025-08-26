import { product } from "../data/product.js";

const quantity = document.querySelector('.quantity')
let cartCountHMTL = document.querySelector('.cart-count')
let quantityHTML = 0;
quantity.textContent = quantityHTML;


let cart = [{
    productId: '1',
    quantity: 0
}]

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

if (cart[0].quantity === 0) {
    cartCountHMTL.style.display = 'none'
} else {
    cartCountHMTL.style.display = 'flex'
    cartCountHMTL.textContent = cart[0].quantity
}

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



// show cart items
const cartBtn = document.querySelector('.cart');

cartBtn.addEventListener('click', () => {
    document.querySelector('.cart-container').classList.toggle('show');
    renderCartItems();
})

