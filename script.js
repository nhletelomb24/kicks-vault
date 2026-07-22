// ===== KicksVault Shopping Cart =====

let cart = [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to cart!");
}

function updateCart() {

    document.getElementById("cartCount").innerText = cart.length;

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    console.log("Cart Total: R" + total);

}

// ===== Search =====

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const search = searchInput.value.toLowerCase();

    const products = document.querySelectorAll(".product");

    products.forEach(product => {

        const name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(search)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

});

// ===== Cart Button =====

document.getElementById("cartBtn").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;

    }

    let message = "🛒 Your Cart\n\n";

    let total = 0;

    cart.forEach(item => {

        message += item.name + " - R" + item.price + "\n";

        total += item.price;

    });

    message += "\n--------------------";
    message += "\nTotal: R" + total;

    alert(message);

});