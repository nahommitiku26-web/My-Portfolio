
// DAY 20 - SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(function(element) {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });

}

// Run when scrolling
window.addEventListener("scroll", revealOnScroll);

// Run when page opens
revealOnScroll();


// SCROLL PROGRESS BAR

window.addEventListener("scroll", function() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    document.querySelector(".scroll-progress")
        .style.width = progress + "%";

});
