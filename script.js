const swiper = new Swiper(".testimonialSwiper", {
  loop: true,

  centeredSlides: true,
  slidesPerView: 3,
  spaceBetween: 30,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});

// ===== MOBILE NAVBAR =====
const toggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

toggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});



const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault(); // page reload bandh

    // simple validation
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields!");
        return;
    }

    // success message
    alert("Message Sent Successfully ✅");

    // clear form
    form.reset();

});


