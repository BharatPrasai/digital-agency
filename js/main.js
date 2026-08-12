document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector("button[type=\"submit\"]");
      submitBtn.textContent = "Submitting Request...";
      submitBtn.disabled = true;

      setTimeout(() => {
        alert("Thank you! Your request has been received. Our team will contact you shortly.");
        contactForm.reset();
        submitBtn.textContent = "Submit Project Request";
        submitBtn.disabled = false;
      }, 1200);
    });
  }
});
