const obj = [];
const listElement = document.querySelector("#product-list");
const formElement = document.querySelector("#product-form");
const formatCurrency = (price) => {
    return price.toLocaleString("it-IT", {
        style: "currency",
        currency: "VND"
    });
};
formElement.addEventListener("submit", (event) {
    event.preventDefault();
    const nameInput = document.querySelector("#product-name");
    const priceInput = document.querySelector("#product-price");
    const name = nameInput.value.trim();
    const price = +priceInput.value;
    if (!name || isNaN(price) || price <= 0) {
        alert("Dữ liệu không hợp lệ!");
        return;
    }
    obj.push({
        id: Date.now(),
        name,
        price
    });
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
                <span class="price">
                    Giá: ${formatCurrency(product.price)}
                </span>
            </div>
            <button class="delete-btn">Xóa</button>
            <button class="edit-price-btn">Sửa giá</button>
        </li>`;
    });

    listElement.innerHTML = html;
}
listElement.addEventListener("click", (event) {
    handleDelete(event);
    handleEditPrice(event);
});
function handleDelete(event) {
    if (event.target.className !== "delete-btn"){
       return; 
    } 
    const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!confirmDelete){
       return; 
    } 
    const li = event.target.parentElement;
    li.remove();
}
function handleEditPrice(event) {
    if (event.target.className !== "edit-price-btn"){
       return; 
    } 
    const newPrice = prompt("Nhập giá mới (VND):");
    const li = event.target.parentElement;
    const priceElement = li.querySelector(".price");

    priceElement.innerHTML =
        "Giá: " + formatCurrency(priceNumber);
}