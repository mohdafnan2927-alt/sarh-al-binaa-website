// ==============================
// MOBILE NAVIGATION
// ==============================

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {

    menuButton.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    document.querySelectorAll(".nav a").forEach(link => {

        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });

    });

}


// ==============================
// CONTACT FORM
// ==============================

const quoteForm = document.getElementById("quote-form");

if (quoteForm) {

    quoteForm.addEventListener("submit", event => {

        event.preventDefault();

        const data = new FormData(event.currentTarget);

        const subject = encodeURIComponent(
            "Website enquiry - SARH AL BINAA"
        );

        const body = encodeURIComponent(
            `Name: ${data.get("name")}
Email: ${data.get("email")}
Phone: ${data.get("phone")}

Project details:
${data.get("message")}`
        );

        // Replace with the confirmed business email.
        const businessEmail = "REPLACE-WITH-BUSINESS-EMAIL";

        if (businessEmail === "REPLACE-WITH-BUSINESS-EMAIL") {

            document.getElementById("form-note").textContent =
                "Please configure the business email address before submitting.";

            return;

        }

        window.location.href =
            `mailto:${businessEmail}?subject=${subject}&body=${body}`;

        document.getElementById("form-note").textContent =
            "Your email application should open.";

    });

}