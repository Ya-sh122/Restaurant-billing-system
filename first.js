const API_URL = "https://crudcrud.com/api/ea813a5992444b9a97b14d66bdc5dd10/orders";

const form = document.getElementById("orderForm");
const orderList = document.getElementById("orderList");

// When page loads, get old orders from server
window.onload=function(){
    loadOrders();
};
// window.addEventListener("DOMContentLoaded", loadOrders);


form.addEventListener("submit", addOrder);

//when form is submitted
function addOrder(e) {   
    e.preventDefault();  //stop page reload

    const order = {
        dish: document.getElementById("dish").value,
        price: document.getElementById("price").value,
        table: document.getElementById("table").value
    };

    fetch(API_URL, {      //Send order to server
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
    })
    .then(res => res.json())
    .then(data => {
        showOrder(data);  //show orderon screen
        form.reset();      //clear form
    });
}


//Get all order from server
function loadOrders() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            data.forEach(order => showOrder(order));
        });
}

//show single order on screen
function showOrder(order) {
    const li = document.createElement("li");
    li.innerHTML = `
        <strong>${order.table}</strong> - 
        ${order.dish} : ₹${order.price}
        <button onclick="deleteOrder('${order._id}', this)">Delete</button>
    `;
    orderList.appendChild(li);
}

function deleteOrder(id, btn) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        btn.parentElement.remove();
    });
}
