function addToCart(id) {
    console.log(id);
}

let container = document.getElementById('productCards');

for (let i = 0; i < products.length; i++) {
    let product = products[i];

    let card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = 
        '<div class="card-img">' +
            '<img src="' + product.thumbnail + '" alt="' + product.title + '">' +
            '<div class="discount">' + product.discountPercentage + '%</div>' +
            '<div class="category">' + product.category + '</div>' +
        '</div>' +
        '<div class="card-body">' +
            '<div class="card-title">' + product.title + '</div>' +
            '<div class="card-desc">' + product.description + '</div>' +
        '</div>' +
        '<div class="card-footer">' +
            '<div class="card-price">' + product.price + ' $</div>' +
            '<div class="fa fa-shopping-cart cart-icon" onclick="addToCart(' + product.id + ')"></div>' +
        '</div>';

    container.appendChild(card);
}
