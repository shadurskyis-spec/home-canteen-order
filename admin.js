function initAdmin() {
  if (currentUser() !== "propassad") {
    location.href = "index.html";
    return;
  }

  renderOrders();
}

// =====================
// BACK TO LOGIN BUTTON
// =====================
function goBack() {
  sessionStorage.clear();
  location.href = "index.html";
}

// =====================
// SAVE MENU
// =====================
function saveMenu() {
  const day = document.getElementById("day").value;

  let menu = getMenu();
  if (!menu) menu = {};

  menu[day] = {
    o1: {
      b: document.getElementById("o1b").value,
      l: document.getElementById("o1l").value,
      s: document.getElementById("o1s").value
    },
    o2: {
      b: document.getElementById("o2b").value,
      l: document.getElementById("o2l").value,
      s: document.getElementById("o2s").value
    }
  };

  setMenu(menu);

  alert("Menu sent to all users!");
}

// =====================
// SHOW ORDERS
// =====================
function renderOrders() {
  const orders = getOrders();
  const box = document.getElementById("orders");

  if (!orders.length) {
    box.innerHTML = "No orders";
    return;
  }

  box.innerHTML = orders.map(o => `
    <div class="card">
      <b>User:</b> ${o.user}<br>
      <b>Day:</b> ${o.day}<br>
      <b>Option:</b> ${o.option}
    </div>
  `).join("");
}