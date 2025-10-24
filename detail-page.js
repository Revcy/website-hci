document.getElementById('add-to-cart').addEventListener('click', function() {
    const item = {
        name: 'Iphone Pertamax',
        price: 1299,
        quantity: 1
    };

    const storedItem = JSON.parse(localStorage.getItem('cartItem'));
    
    if (storedItem) {
        // If the item exists, increase the quantity
        item.quantity = storedItem.quantity + 1;
    }    
    
    // Store item in localStorage
    localStorage.setItem('cartItem', JSON.stringify(item));
});

document.getElementById('search-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        document.getElementById('search-button').click();
    }
});