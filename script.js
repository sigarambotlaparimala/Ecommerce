// Products
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 55000
    },
    {
        id: 2,
        name: "Headphones",
        price: 2500
    },
    {
        id: 3,
        name: "Smart Watch",
        price: 4000
    },
    {
        id: 4,
        name: "Shoes",
        price: 1800
    },
    {
        id: 5,
        name: "Phone",
        price: 25000
    },
    {
        id: 6,
        name: "Keyboard",
        price: 1500
    }
];

// Load cart from Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to Cart
function addToCart(id){

    const product = products.find(p => p.id === id);

    const item = cart.find(p => p.id === id);

    if(item){
        item.quantity++;
    }else{
        cart.push({
            ...product,
            quantity:1
        });
    }

    saveCart();

}

// Save Cart
function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCart();

}

// Update Cart
function updateCart(){

    const cartItems = document.getElementById("cart-items");

    const totalItems = document.getElementById("total-items");

    const totalPrice = document.getElementById("total-price");

    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML="";

    let items=0;

    let price=0;

    if(cart.length===0){

        cartItems.innerHTML="<p>Cart is Empty</p>";

    }

    cart.forEach(item=>{

        items += item.quantity;

        price += item.price * item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">

            <div>

                <h4>${item.name}</h4>

                <p>₹${item.price}</p>

            </div>

            <div>

                <button onclick="decrease(${item.id})">-</button>

                ${item.quantity}

                <button onclick="increase(${item.id})">+</button>

                <button onclick="removeItem(${item.id})">
                ❌
                </button>

            </div>

        </div>
        `;

    });

    totalItems.innerText = items;

    totalPrice.innerText = price;

    cartCount.innerText = items;

}

// Increase Quantity
function increase(id){

    const item = cart.find(p=>p.id===id);

    item.quantity++;

    saveCart();

}

// Decrease Quantity
function decrease(id){

    const item = cart.find(p=>p.id===id);

    item.quantity--;

    if(item.quantity===0){

        cart = cart.filter(p=>p.id!==id);

    }

    saveCart();

}

// Remove Product
function removeItem(id){

    cart = cart.filter(p=>p.id!==id);

    saveCart();

}

// Search Products
document.getElementById("search").addEventListener("keyup",function(){

    let value = this.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card=>{

        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(value)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});

// Dark Mode
document.getElementById("themeBtn").addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});

// Load Cart
updateCart();