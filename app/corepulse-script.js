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
      }
      document.querySelectorAll(".faq-item.open").forEach((i) => {
        i.querySelector(".faq-body").style.maxHeight =
          i.querySelector(".faq-body").scrollHeight + "px";
      });
