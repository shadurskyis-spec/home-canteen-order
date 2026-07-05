const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

function initOrder() {
  if (!currentUser()) location.href = "index.html";

  const day = document.getElementById("day");
  day.innerHTML = DAYS.map(d => `<option>${d}</option>`).join("");

  renderMenu();
}

function renderMenu() {
  const menu = getMenu();
  const day = document.getElementById("day").value;

  const box = document.getElementById("menu");

  if (!menu || !menu[day]) {
    box.innerHTML = "<p>No menu yet</p>";
    return;
  }

  const m = menu[day];

  box.innerHTML = `
    <div class="card">
      <h3>Option 1</h3>
      ${m.o1.b}<br>${m.o1.l}<br>${m.o1.s}
    </div>

    <div class="card">
      <h3>Option 2</h3>
      ${m.o2.b}<br>${m.o2.l}<br>${m.o2.s}
    </div>
  `;
}

function saveOrder() {
  const user = currentUser();
  const day = document.getElementById("day").value;
  const option = document.getElementById("option").value;

  let orders = getOrders();

  orders = orders.filter(o => !(o.user === user && o.day === day));

  orders.push({
    user,
    day,
    option
  });

  setOrders(orders);

  alert("Order saved!");
}