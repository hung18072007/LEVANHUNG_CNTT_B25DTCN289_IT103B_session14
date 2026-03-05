const obj = [];
const listElement = document.querySelector("#product-list");
const formElement = document.querySelector("#product-form");
formElement.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.querySelector("#product-name");
    const priceInput = document.querySelector("#product-price");
    const name = nameInput.value.trim();
    const price = +priceInput.value;
    if (!name || price <= 0) {
        alert("Vui lòng nhập hợp lệ!");
        return;
    }
    const newProduct = { name, price };
    obj.push(newProduct);
    let html = "";
    obj.forEach((product) => {
        html += `
        <li class="product-item">
            <strong>${product.name}</strong><br>
            Giá: ${product.price.toLocaleString()} VND
        </li>`;
    });
    listElement.innerHTML = html;
    nameInput.value = "";
    priceInput.value = "";
});