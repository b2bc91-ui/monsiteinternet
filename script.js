const liens = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");

function afficher(id) {
  sections.forEach(s => s.classList.toggle("active", s.id === id));
  liens.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + id));
}

liens.forEach(lien => {
  lien.addEventListener("click", e => {
    e.preventDefault();
    afficher(lien.getAttribute("href").slice(1));
  });
});