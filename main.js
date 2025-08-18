const minusButton = document.querySelector('.minus')
const plusButton = document.querySelector('.plus')
let quantityInput = document.querySelector('.quantity')
let stockNotice = document.querySelector('#stock-notice')
const addToCartButton = document.querySelector('.add-to-cart-button')
let cartCount = document.querySelector('.cart-count')


let quantity = 1;
const availableStock = 5;
// let cartCountValue = 0;
cartCount.textContent = localStorage.getItem('cartValue') || 0; //localStorage.getItem('addedToCart') ||

stockNotice.textContent = `We have ${availableStock} items in stock for this product.`;

quantityInput.textContent = quantity;

minusButton.disabled = true;

minusButton.addEventListener('click', () => {
    decrimentQuantity()
})

plusButton.addEventListener('click', () => {
    incrementQuantity()
})

//decriment quantity function
function decrimentQuantity() {
    quantity -= 1;
    quantityInput.textContent = quantity;
    plusButton.disabled = false;

    if (quantityInput.textContent === '1') {
        minusButton.disabled = true;
    }
}

//increment quantity
function incrementQuantity() {
    quantity += 1;
    quantityInput.textContent = quantity;
    minusButton.disabled = false;

    if (quantityInput.textContent >= availableStock) {
        plusButton.disabled = true;
    }
}

// add to cart function
let cartQuantity = Number(localStorage.getItem('cartValue')) || 0;

function addToCartFunction(newCartQuantity) {
    cartQuantity += newCartQuantity;
    cartCount.textContent = cartQuantity;

    // console.log(typeof cartQuantity)
    localStorage.setItem('cartValue', JSON.stringify(cartQuantity))
}

addToCartButton.addEventListener('click', () => {
    const newQuantityInput = Number(quantityInput.textContent);
    addToCartFunction(newQuantityInput);
});

const images = [{
    name: "image-product-1.jpg",
    alt: "Sneaker Image 1",
    id: 1
},
{
    name: "image-product-2.jpg",
    alt: "Sneaker Image 2",
    id: 2
},
{
    name: "image-product-3.jpg",
    alt: "Sneaker Image 3",
    id: 3
},
{
    name: "image-product-4.jpg",
    alt: "Sneaker Image 4",
    id: 4
}
]

const clickableImages = document.querySelector('.image-gallery');
const selectedImage = document.querySelector('.selected-image');

let html = '';
images.forEach(image => {
    renderImages(image.name, image.alt, image.id)
})

function renderImages(name, alt, id) {
    html += `<div class='image-container' >
                <div class='overlay'></div>
                <img
                    src='./images/${name}'
                    alt="${alt}"
                    class='product-image'
                    data-id='${id}'
                />
            </div>`;

    clickableImages.innerHTML = html;
}

const productImage = document.querySelectorAll('.product-image')
const productImageContainer = document.querySelectorAll('.image-container')

// productImage.forEach((image) => {
//     image.addEventListener('click', () => {
//         selectedImage.src = image.src;

//         document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active-overlay'))

//         const container = image.closest('.image-container');
//         const overlay = container.querySelector('.overlay');
//         overlay.classList.add('active-overlay');
//     });
// })

clickableImages.addEventListener('click', e => {
    if (e.target.classList.contains('product-image')) {
        selectedImage.src = e.target.src;

        document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active-overlay'))

        e.target.closest('.image-container')
            .querySelector('.overlay')
            .classList.add('active-overlay')
    }
})

/*
steps:

   the overlay will only appear to an active or selected image

   loop through the container and set the class active to overlay based on
   which is selected

   ccheck if the container has the active image based on 

*/
