const menuButton = document.querySelector(".menu-button");
const menuList = document.querySelector("#primary-menu");

if (menuButton && menuList) {
  document.body.classList.add("js-enhanced");
  menuButton.hidden = false;

  function setMenuOpen(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuList.classList.toggle("is-open", isOpen);
  }

  setMenuOpen(false);

  menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  document.addEventListener("keydown", function (event) {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isOpen) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}
