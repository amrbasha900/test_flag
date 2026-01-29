function applyTestFlag() {
  document.body.classList.add("test-flag-enabled");

  const navbarBrand = document.querySelector(".navbar .navbar-brand");
  if (!navbarBrand) {
    return;
  }

  const existingBadge = document.querySelector(".test-flag-badge");
  if (existingBadge) {
    return;
  }

  const badge = document.createElement("span");
  badge.className = "test-flag-badge";
  badge.textContent = "TEST SERVER";
  navbarBrand.appendChild(badge);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", applyTestFlag);
} else {
  applyTestFlag();
}
