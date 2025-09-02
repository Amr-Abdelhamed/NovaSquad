function footer() {
  const currentYear = new Date().getFullYear();
  const footerText = `&copy; ${currentYear} NovaSquad. All rights reserved.`;
  document.getElementById("Foot").innerHTML = footerText;
}
document.addEventListener("DOMContentLoaded", footer);

const backToTop = document.getElementById("backToTop");
window.onscroll = function () {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
};
// Scroll to top on click
backToTop.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
