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


//open modal
slides.forEach(slide => {
    slide.addEventListener('click', () => {
        document.querySelector('.modal').style.display = 'flex'
    })
})
