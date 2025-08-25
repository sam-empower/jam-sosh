(function () {
  const init = () => {
    const radioInputs = document.querySelectorAll('input[type="radio"]');
    radioInputs.forEach((input) => {
      input.addEventListener("change", function () {
        const radioName = this.name;
        const allRadios = document.querySelectorAll(
          `input[name="${radioName}"]`,
        );
        allRadios.forEach((radio) => {
          const checkSpan =
                radio.nextElementSibling.querySelector("span");
          if (checkSpan) {
            if (radio.checked) {
              checkSpan.style.opacity = "1";
            } else {
              checkSpan.style.opacity = "0";
            }
          }
        });
      });
    });

    const form = document.querySelector('form[data-container="1"]');
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert(
          "Thank you for your RSVP! We can't wait to celebrate with you.",
        );
      });
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
