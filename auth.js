const USERS = ["propass1","propass2","propass3","propassad"];

function login() {
  const p = document.getElementById("pass").value;

  if (!USERS.includes(p)) {
    document.getElementById("msg").innerText = TEXT[lang].wrong;
    return;
  }

  sessionStorage.setItem("user", p);

  if (p === "propassad") {
    location.href = "admin.html";
  } else {
    location.href = "order.html";
  }
}

function logout() {
  sessionStorage.clear();
  location.href = "index.html";
}

function currentUser() {
  return sessionStorage.getItem("user");
}