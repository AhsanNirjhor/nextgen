window.toggleFaq = function toggleFaq(btn) {
  const item = btn.parentElement;
  const body = item.querySelector(".faq-body");
  const isOpen = item.classList.contains("open");
  document.querySelectorAll(".faq-item").forEach((i) => {
    i.classList.remove("open");
    i.querySelector(".faq-body").style.maxHeight = "0";
  });
  if (!isOpen) {
    item.classList.add("open");
    body.style.maxHeight = body.scrollHeight + "px";
  }
};

function wireButtons() {
  document
    .querySelectorAll("button[data-scroll], button[data-href]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const scrollTarget = button.getAttribute("data-scroll");
        const href = button.getAttribute("data-href");

        if (scrollTarget) {
          const section = document.querySelector(scrollTarget);
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          return;
        }

        if (href) {
          if (href.startsWith("#")) {
            const section = document.querySelector(href);
            if (section) {
              section.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            return;
          }
          window.location.href = href;
        }
      });
    });
}

document.querySelectorAll(".faq-item.open").forEach((i) => {
  i.querySelector(".faq-body").style.maxHeight =
    i.querySelector(".faq-body").scrollHeight + "px";
});

wireButtons();
