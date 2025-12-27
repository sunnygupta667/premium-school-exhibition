document.addEventListener("DOMContentLoaded", () => {
  // --- Header Scroll Effect ---
  const header = document.getElementById("main-header");

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll);

  // --- Features Slider Logic ---
  const track = document.getElementById("featuresTrack");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  if (track && prevBtn && nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: 300, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -300, behavior: "smooth" });
    });
  }

  // --- Form Validation ---
  const form = document.querySelector(".lead-form__form");
  const submitBtn = document.querySelector(".btn--submit");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputs = form.querySelectorAll("input, select");
      let isValid = true;

      inputs.forEach((input) => {
        if (!input.value) {
          input.style.borderColor = "#ff4d4d"; // Red error
          isValid = false;
        } else {
          input.style.borderColor = "rgba(255,255,255,0.3)";
        }
      });

      if (isValid) {
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Sending...</span>`;
        submitBtn.style.background = "#eaddff";

        setTimeout(() => {
          submitBtn.innerHTML = `<span>Success!</span> <i class="fa-solid fa-check"></i>`;
          submitBtn.style.background = "#4caf50";
          submitBtn.style.color = "white";
          form.reset();

          setTimeout(() => {
            submitBtn.innerHTML = originalContent;
            submitBtn.style.background = "";
            submitBtn.style.color = "";
          }, 3000);
        }, 1500);
      }
    });
  }
});
