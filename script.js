// Sifariş göndərmək
function sendOrder() {
    const table = document.getElementById("tableNumber").value;
    const text = document.getElementById("orderText").value;

    if (!table || !text) {
        alert("Masa nömrəsi və sifariş məcburidir!");
        return;
    }

    const order = {
        table: table,
        text: text,
        time: new Date().toLocaleTimeString()
    };

    // Mövcud sifarişləri götür
    let orders = JSON.parse(localStorage.getItem("orders") || "[]");

    // Yeni sifarişi əlavə et
    orders.push(order);

    // Yenidən yaddaşa yaz
    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Sifariş göndərildi!");
}

// Mətbəx səhifəsində sifarişləri göstərmək
if (window.location.pathname.includes("kitchen.html")) {
    showOrders();
}

function showOrders() {
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const container = document.getElementById("orders");

    container.innerHTML = "";

    orders.forEach((order, index) => {
        container.innerHTML += `
            <div style="border:1px solid #000; padding:10px; margin:10px;">
                <b>Masa:</b> ${order.table}<br>
                <b>Sifariş:</b> ${order.text}<br>
                <b>Vaxt:</b> ${order.time}<br><br>
                <button onclick="completeOrder(${index})">Hazırdır</button>
            </div>
        `;
    });
}

// Sifariş silmək (hazırdır)
function completeOrder(i) {
    let orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.splice(i, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    showOrders();
}
