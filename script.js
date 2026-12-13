
function toggleMenu() {
    const menu = document.querySelector(".nav-links");
    menu.classList.toggle("active");
}

const categoryCheckboxes = document.querySelectorAll(".category-filter");
const searchInput = document.getElementById("search-input");
const products = document.querySelectorAll("#collection-container .product-card");
const noProducts = document.getElementById("no-products");

function filterProducts() {

    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(function(checkbox) {
            return checkbox.checked;
        })
        .map(function(checkbox) {
            return checkbox.value;
        });

    const searchValue = searchInput ? searchInput.value.toLowerCase().trim() : "";

    let visibleCount = 0;

    products.forEach(function(product) {

        const category = product.dataset.category;
        const productName = product.querySelector("h3").textContent.toLowerCase();

        const categoryMatch = selectedCategories.length === 0 ||
            selectedCategories.includes(category);

        const searchMatch = productName.includes(searchValue);

        if (categoryMatch && searchMatch) {
            product.style.display = "";
            visibleCount++;
        } else {
            product.style.display = "none";
        }

    });

    if (noProducts) {
        noProducts.style.display = visibleCount === 0 ? "block" : "none";
    }
}

categoryCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", filterProducts);
});

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("form-message").textContent =
            "Thank you! Your message has been submitted.";

        contactForm.reset();

    });

}
