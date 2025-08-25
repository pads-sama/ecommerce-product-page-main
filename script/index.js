import { product } from "../data/product.js";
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
