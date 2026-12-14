document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("registrationForm");
  if (form) {
    const dob = form.querySelector('input[name="dob"]');
    if (dob) dob.max = new Date().toISOString().split("T")[0];
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        form.reportValidity();
      }
    });
  }
});