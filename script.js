/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("open");

        if (navLinks.classList.contains("open")) {
            menuToggle.innerHTML = "✕";
        } else {
            menuToggle.innerHTML = "☰";
        }

    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {
            navLinks.classList.remove("open");
            menuToggle.innerHTML = "☰";
        });

    });
}


/* CLOSE OFFER BAR */

const closeOffer = document.getElementById("closeOffer");

if (closeOffer) {

    closeOffer.addEventListener("click", function() {

        const offerBar = document.getElementById("offerBar");

        if (offerBar) {
            offerBar.style.display = "none";
        }

    });
}

/* COLLECTION SEARCH AND CATEGORY FILTER */

const searchInput = document.getElementById("searchInput");

const categoryCheckboxes = document.querySelectorAll(
    ".category-checkbox"
);

const productGrid = document.getElementById("productGrid");

const noResults = document.getElementById("noResults");

if (searchInput && productGrid) {

    const products = productGrid.querySelectorAll(".product-card");

    function filterProducts() {

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        const selectedCategories = Array.from(categoryCheckboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        let visibleCount = 0;

        products.forEach(product => {

            const productName = product.querySelector("h3")
                .textContent.toLowerCase();

            const productCategory = product.dataset.category;

            const matchesSearch = productName.includes(searchValue);

            const matchesCategory =
                selectedCategories.length === 0 ||
                selectedCategories.includes(productCategory);

            if (matchesSearch && matchesCategory) {

                product.style.display = "block";
                visibleCount++;

            } else {

                product.style.display = "none";

            }

        });

        if (noResults) {
            noResults.hidden = visibleCount > 0;
        }

    }

    searchInput.addEventListener("input", filterProducts);

    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", filterProducts);
    });

}


/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value;

        const formMessage = document.getElementById("formMessage");

        formMessage.textContent =
            "Thank you " + name + "! Your message has been submitted successfully in this demo.";

        contactForm.reset();

    });

}