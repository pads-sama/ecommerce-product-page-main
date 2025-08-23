import { images } from "../data/images.js";

export function displayImage() {
    let html =
        `
        <div class="main-image">
          <img
            src="./images/${images[0].name}"
            alt="${images[0].alt}"
            class="selected-image"
          />
        </div>
        <div class="image-gallery">
        `;

    images.forEach((image, index) => {
        html +=
            ` <div class='image-container' >
                <div class='overlay ${index === 0 ? 'active-overlay' : ''}'></div>
                <img
                    src='./images/${image.name}'
                    alt="${image.alt}"
                    class='product-image'
                    data-id='${image.id}'
                />
            </div>
        `;
    })
    html += '</div>';

    document.querySelector('.product-images').innerHTML = html;

    document.querySelector('.image-gallery').addEventListener('click', (e) => {
        if (e.target.classList.contains('product-image')) {

            document.querySelector('.selected-image').src = e.target.src;

            document.querySelectorAll('.overlay').forEach(o => o.classList.remove('active-overlay'))

            e.target.closest('.image-container')
                .querySelector('.overlay')
                .classList.add('active-overlay')
        }
    })
}