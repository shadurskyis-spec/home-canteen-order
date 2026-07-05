function getMenu() {
  return JSON.parse(localStorage.getItem("menu") || "{}");
}

function setMenu(m) {
  localStorage.setItem("menu", JSON.stringify(m));
}

function getOrders() {
  return JSON.parse(localStorage.getItem("orders") || "[]");
}

function setOrders(o) {
  localStorage.setItem("orders", JSON.stringify(o));
}

function currentUser() {
  return sessionStorage.getItem("user");
}