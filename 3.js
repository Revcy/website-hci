document.addEventListener('DOMContentLoaded', function() {

    let cartItem = JSON.parse(localStorage.getItem('cartItem'));
    const cartItemsDiv = document.querySelector('.left');


    function showItems() {
        cartItemsDiv.innerHTML = '';
        
        if (cartItem && cartItem.quantity > 0) {
            for (let i = 0; i < cartItem.quantity; i++) {
                cartItemsDiv.innerHTML +=
                `<div>
                    <div class="buy">
                        <div class="product">
                            <img src="./product.png" alt="">
                        </div>
                        <div class="desc">
                            <h3>iPhone Pertamax - The Ultimate Edition -<br>
                                Black - 128GB Storage 
                            </h3>
                            <h3>$1,300</h3>
                            <div class="tags">
                                <img src="./tag1.png" alt="">
                                <img src="./tag2.png" alt="">
                            </div>
                            <div class="btn">
                                <a href=""><button class="remove-btn">Remove</button></a>
                            </div>
                        </div>
                    </div>
                    <hr style="margin: 30px 0;">
                </div>`;
            }
        } else {
            cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        }
    }

    function showPrice() {
        const rightSum = document.querySelector('.right-sum');
        const totalDiv = document.querySelector('.total');
        
        if (cartItem && cartItem.quantity > 0) {
            var subtotal = 1300 * cartItem.quantity;
            var discount = subtotal / 5;
            var tax = (subtotal - discount) / 10;
            var total = subtotal - discount + tax;
            
            rightSum.innerHTML = `
            <div>
                <h3>$${subtotal}</h3>
                <h3>- $${discount}</h3>
                <h3>+ $${tax}</h3>
            </div>`;
            
            totalDiv.innerHTML = `
            <div>
                <h3>TOTAL:</h3>
                <h3>$${total}</h3>    
            </div>`;
        } else {
            rightSum.innerHTML = `
            <div>
                <h3>$0</h3>
                <h3>- $0</h3>
                <h3>+ $0</h3>
            </div>`;
            
            totalDiv.innerHTML = `
            <div>
                <h3>TOTAL:</h3>
                <h3>$0</h3>    
            </div>`;
        }
    }


    cartItemsDiv.addEventListener('click', function(event) {
        if (event.target.classList.contains('remove-btn')) {
            cartItem.quantity--;
            if (cartItem.quantity === 0) {
                cartItem = null;
                localStorage.removeItem('cartItem');
            } else {
                localStorage.setItem('cartItem', JSON.stringify(cartItem));
            }
            showItems();
            showPrice();
        }
    });


    showItems();
    showPrice();
});

function showPopup() {
    document.getElementById('popupContainer').style.display = 'flex';
}

function confirmPayment() {
    hidePopup();
}

function hidePopup() {
    document.getElementById('popupContainer').style.display = 'none';
}

window.onload = function() {
    showPopup();
}

document.getElementById('checkoutForm').addEventListener('submit', function(event) {
    event.preventDefault();
});

document.getElementById('search-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        document.getElementById('search-button').click();
    }
});