// profile.js

const productsContainer = document.getElementById("productsContainer");

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
}

function displayProducts() {

    const products = getProducts();

    productsContainer.innerHTML = "";

    if (products.length === 0) {

        productsContainer.innerHTML = `
            <div class="no-products">
                <h2>📦 لا توجد منتجات</h2>
                <p>لم تقم بنشر أي منتج حتى الآن.</p>
            </div>
        `;

        return;
    }

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        let mediaHTML = "";

        if (product.media && product.media.length > 0) {

            const firstMedia = product.media[0];

            if (firstMedia.type.startsWith("image/")) {

                mediaHTML = `
                    <img
                        src="${firstMedia.data}"
                        class="product-image"
                    >
                `;

            } else if (firstMedia.type.startsWith("video/")) {

                mediaHTML = `
                    <video
                        src="${firstMedia.data}"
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

                    <span>📂 ${product.category}</span>

                    <span>📍 ${product.location}</span>

                    <span>📦 ${product.condition}</span>

                </div>

                <small>
                    📅 ${product.date}
                </small>

                <button
                    class="delete-button"
                    onclick="deleteProduct(${product.id})"
                >
                    🗑️ حذف المنتج
                </button>

            </div>
        `;

        productsContainer.appendChild(card);

    });
}


// حذف المنتج
function deleteProduct(productId) {

    const confirmDelete = confirm(
        "هل أنت متأكد أنك تريد حذف هذا المنتج؟"
    );

    if (!confirmDelete) {
        return;
    }

    let products = getProducts();

    products = products.filter(product => product.id !== productId);

    saveProducts(products);

    displayProducts();
}


// عرض المنتجات عند فتح الصفحة
displayProducts();