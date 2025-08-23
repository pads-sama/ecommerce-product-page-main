// import { images } from "../data/images.js";
// import { displayImage } from "./displayImage.js";

// const modalContainer = document.querySelector('.modal-image');

// //render image to the page
// displayImage();

// //open modal
// document.querySelector('.main-image').addEventListener('click', () => {
//     modalContainer.style.display = 'flex'
// })

// let html =
//     `
//     <div class="modal-container">
//         <div class="main-image">
//           <img
//             src="./images/${images[0].name}"
//             alt="${images[0].alt}"
//             class="selected-image"
//           />
//         </div>
//         <div class="image-gallery">
//         `;

// images.forEach((image, index) => {
//     html +=
//         ` <div class='image-container-modal' >
//                 <div class='overlay ${index === 0 ? 'active-overlay' : ''}'></div>
//                 <img
//                     src='./images/${image.name}'
//                     alt="${image.alt}"
//                     class='product-image'
//                     data-id='${image.id}'
//                 />
//             </div>
//         `;
// })
// html += '</div> </div>';

// modalContainer.innerHTML = html;

// modalContainer.addEventListener('click', () => {
//     modalContainer.style.display = 'none'
// })