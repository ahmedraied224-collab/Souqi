// sell.js

const productForm = document.getElementById("productForm");
const mediaInput = document.getElementById("media");
const preview = document.getElementById("preview");

// معاينة الصور والفيديو
mediaInput.addEventListener("change", function () {
    preview.innerHTML = "";

    const files = Array.from(mediaInput.files);

    files.forEach(file => {
        const url = URL.createObjectURL(file);

        if (file.type.startsWith("image/")) {
            const img = document.createElement("img");
            img.src = url;
            img.style.width = "150px";
            img.style.height = "150px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "10px";
            img.style.margin = "5px";

            preview.appendChild(img);
        }

        if (file.type.startsWith("video/")) {
            const video = document.createElement("video");
            video.src = url;
            video.controls = true;
            video.style.width = "250px";
            video.style.height = "150px";
            video.style.borderRadius = "10px";
            video.style.margin = "5px";

            preview.appendChild(video);
        }
    });
});


// تحويل الملف إلى Base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = error => reject(error);

        reader.readAsDataURL(file);
    });
}


// نشر المنتج
productForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const productName = document.getElementById("productName").value.trim();
    const price = document.getElementById("price").value;
    const currency = document.getElementById("currency").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();
    const condition = document.getElementById("condition").value;
    const location = document.getElementById("location").value.trim();

    const files = Array.from(mediaInput.files);

    // تحويل الصور والفيديوهات
    const media = [];

    for (const file of files) {

        const base64 = await fileToBase64(file);

        media.push({
            name: file.name,
            type: file.type,
            data: base64
        });
    }


    // إنشاء بيانات المنتج
    const product = {

        id: Date.now(),

        name: productName,

        price: price,

        currency: currency,

        category: category,

        description: description,

        condition: condition,

        location: location,

        media: media,

        date: new Date().toLocaleDateString("ar-EG")
    };


    // جلب المنتجات القديمة
    let products = JSON.parse(localStorage.getItem("products")) || [];


    // إضافة المنتج الجديد
    products.push(product);


    // حفظ المنتجات
    localStorage.setItem("products", JSON.stringify(products));


    alert("✅ تم نشر المنتج بنجاح!");


    // الانتقال إلى الصفحة الرئيسية
    window.location.href = "home.html";
});


// العودة للرئيسية
function goHome() {
    window.location.href = "home.html";
}