/* =========================
   LOAD USER DATA
========================= */
function loadUser() {
  const drafts = getDrafts();

  if (!drafts[currentUser]) {
    drafts[currentUser] = {
      option: "1",
      breakfast: "",
      lunch: "",
      supper: "",
      saved: false
    };
    setDrafts(drafts);
  }

  const d = drafts[currentUser];

  // RULE 7: if NOT saved → force option 1
  if (!d.saved && currentUser !== "propassad") {
    d.option = "1";
  }

  // APPLY UI
  document.getElementById("optionSelect").value = d.option;
  document.getElementById("b").value = d.breakfast || "";
  document.getElementById("l").value = d.lunch || "";
  document.getElementById("s").value = d.supper || "";

  renderAdmin();
}

/* =========================
   SAVE ORDER
========================= */
function saveOrder() {
  const drafts = getDrafts();

  drafts[currentUser] = {
    option: document.getElementById("optionSelect").value,
    breakfast: document.getElementById("b").value,
    lunch: document.getElementById("l").value,
    supper: document.getElementById("s").value,
    saved: true
  };

  setDrafts(drafts);

  const saved = getSavedOrders();

  saved.push({
    id: Date.now(),
    user: currentUser,
    ...drafts[currentUser]
  });

  setSavedOrders(saved);

  document.getElementById("status").innerText =
    LANG[currentLang].save || "Saved";

  renderAdmin();
}

/* =========================
   ADMIN: CREATE WEEK MENU
========================= */
function addWeek() {
  if (currentUser !== "propassad") return;

  const drafts = getDrafts();

  ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].forEach(day => {
    drafts["menu_" + day] = {
      breakfast: "Default Breakfast",
      lunch: "Default Lunch",
      supper: "Default Supper",
      saved: true
    };
  });

  setDrafts(drafts);

  alert("Week menu created");
}

/* =========================
   ADMIN PANEL VIEW
========================= */
function renderAdmin() {
  if (currentUser !== "propassad") return;

  const box = document.getElementById("adminOrders");
  const orders = getSavedOrders();

  if (!orders.length) {
    box.innerHTML = "<p>No orders</p>";
    return;
  }

  box.innerHTML = orders.map((o, i) => `
    <div style="margin-bottom:8px;">
      <b>${o.user}</b>
      <br>
      ${o.breakfast} / ${o.lunch} / ${o.supper}
      <br>
      ${o.user !== "propassad"
        ? `<button onclick="cancelOrder(${i})">Cancel</button>`
        : ""}
    </div>
  `).join("");
}

/* =========================
   ADMIN: CANCEL ORDER
   (FIXED SAFE VERSION)
========================= */
function cancelOrder(index) {
  if (currentUser !== "propassad") return;

  let orders = getSavedOrders();

  if (index >= 0 && index < orders.length) {
    orders.splice(index, 1);
  }

  setSavedOrders(orders);
  renderAdmin();
}

/* =========================
   LOGOUT
========================= */
function logout() {
  location.reload();
}