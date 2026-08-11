// home.js

const productsContainer = document.getElementById("productsContainer");


// جلب المنتجات
const products = JSON.parse(localStorage.getItem("products")) || [];


// إذا لم يوجد منتجات
if (products.length === 0) {

    productsContainer.innerHTML = `
        <div class="no-products">
            <h2>📦 لا توجد منتجات حاليًا</h2>
           <center> <p>كن أول شخص ينشر منتجًا على سوقي!</p> </center>
        </div>
    `;

} else {

    productsContainer.innerHTML = "";

    // عرض المنتجات
    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";


        // عرض الصورة أو الفيديو
        let mediaHTML = "";

        if (product.media && product.media.length > 0) {

            const media = product.media[0];

            if (media.type.startsWith("image/")) {

                mediaHTML = `
                    <img
                        src="${media.data}"
                        class="product-image"
                    >
                `;

            } else if (media.type.startsWith("video/")) {

                mediaHTML = `
                    <video
                        src="${media.data}"
                        class="product-image"
                        controls
                    ></video>
                `;
            }

        } else {

            mediaHTML = `
                <div class="no-image">
                    📦
                </div>
            `;
        }


        card.innerHTML = `

            ${mediaHTML}

            <div class="product-info">

                <h3>${product.name}</h3>

                <div class="product-price">
                    ${product.price} ${product.currency}
                </div>

                <p>
                    ${product.description}
                </p>

                <div class="product-details">

                    <span>
                        📂 ${product.category}
                    </span>

                    <span>
                        📍 ${product.location}
                    </span>

                </div>

                <small>
                    📅 ${product.date}
                </small>

            </div>

        `;

        productsContainer.appendChild(card);

    });
}