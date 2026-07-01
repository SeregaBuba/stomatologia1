const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const backdrop = document.getElementById("backdrop");
const header = document.querySelector(".topbar");

function toggleMenu() {
  menuButton.classList.toggle("active");
  navigation.classList.toggle("active");
  backdrop.classList.toggle("active");

  document.body.style.overflow =
    navigation.classList.contains("active")
      ? "hidden"
      : "";
}

menuButton.addEventListener("click", toggleMenu);

backdrop.addEventListener("click", toggleMenu);

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


const footerGroups = document.querySelectorAll(".footer-group");

footerGroups.forEach(group => {
  const button = group.querySelector(".footer-group__toggle");

  button.addEventListener("click", () => {
    group.classList.toggle("active");
  });
});