const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const projects = [...document.querySelectorAll(".project-card")];
let projectPage = 0;
function showProjects() {
  const mobile = window.innerWidth <= 560;
  const tablet = window.innerWidth <= 850;
  const count = mobile ? 1 : tablet ? 2 : 3;
  projects.forEach((card, index) => {
    const start = projectPage * count;
    card.style.display = index >= start && index < start + count ? "block" : "none";
  });
  document.getElementById("project-count").textContent =
    `${String(projectPage * count + 1).padStart(2, "0")} / 06`;
}
function pageCount() {
  return Math.ceil(projects.length / (window.innerWidth <= 560 ? 1 : window.innerWidth <= 850 ? 2 : 3));
}
document.getElementById("next-project").addEventListener("click", () => {
  projectPage = (projectPage + 1) % pageCount(); showProjects();
});
document.getElementById("prev-project").addEventListener("click", () => {
  projectPage = (projectPage - 1 + pageCount()) % pageCount(); showProjects();
});
window.addEventListener("resize", () => { projectPage = 0; showProjects(); });
showProjects();

document.getElementById("quote-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Website enquiry - SARH AL BINAA");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n\nProject details:\n${data.get("message")}`
  );
  // Replace the address below with the owner's confirmed business email.
  window.location.href = `mailto:REPLACE-WITH-BUSINESS-EMAIL?subject=${subject}&body=${body}`;
  document.getElementById("form-note").textContent =
    "Your email application should open. Add the company's email address in script.js before publishing.";
});
