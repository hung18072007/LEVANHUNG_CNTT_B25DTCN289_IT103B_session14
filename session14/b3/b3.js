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
    // ✅ Thêm vào mảng ở đây
    obj.push(newProduct);

    // ✅ Gọi render sau khi thêm
    renderProduct();
    nameInput.value = "";
    priceInput.value = "";
});
function renderProduct() {
    let html = "";
    obj.forEach((product) => {
        html += `
        <li class="product-item">
            <div>
                <strong>${product.name}</strong><br>
                Giá: ${product.price.toLocaleString()} VND
            </div>
            <button onclick="deleteProduct(this)">Xóa</button>
        </li>`;
    });
    listElement.innerHTML = html;
}
function deleteProduct(button) {
    const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!confirmDelete) return;

    const li = button.parentElement;
    li.remove();
}