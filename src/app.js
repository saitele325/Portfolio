document.addEventListener("DOMContentLoaded", function () {

  const navSearchInput = document.getElementById("nsi");
  const mobileSearchInput = document.getElementById("msi");

  function handleSearch(query) {
    const searchTerm = query.toLowerCase().trim();

    const projectCards = document.querySelectorAll(".pc");
    projectCards.forEach(function (card) {
      const title = (card.getAttribute("data-title") || "").toLowerCase();
      const tech = (card.getAttribute("data-tech") || "").toLowerCase();
      const text = card.textContent.toLowerCase();

      if (searchTerm === "" || title.includes(searchTerm) || tech.includes(searchTerm) || text.includes(searchTerm)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });

    const skillItems = document.querySelectorAll(".si");
    skillItems.forEach(function (item) {
      const name = (item.getAttribute("data-skill-name") || "").toLowerCase();
      const text = item.textContent.toLowerCase();

      if (searchTerm === "" || name.includes(searchTerm) || text.includes(searchTerm)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  }

  if (navSearchInput) {
    navSearchInput.addEventListener("input", function (e) {
      handleSearch(e.target.value);
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener("input", function (e) {
      handleSearch(e.target.value);
    });
  }

  const filterPills = document.querySelectorAll(".fp");
  const projectCards = document.querySelectorAll(".pc");

  filterPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      filterPills.forEach(p => {
        p.classList.remove("active", "bg-white", "text-black", "border-white");
        p.classList.add("bg-neutral-900", "text-neutral-400", "border-neutral-800");
      });

      this.classList.add("active", "bg-white", "text-black", "border-white");
      this.classList.remove("bg-neutral-900", "text-neutral-400", "border-neutral-800");

      const filter = this.getAttribute("data-filter");

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  const codeTabs = document.querySelectorAll(".ct");
  const codeTabContents = document.querySelectorAll(".ctc");

  codeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetTabId = this.getAttribute("data-tab");

      codeTabs.forEach(t => {
        t.classList.remove("active", "bg-[#0a0a0a]", "text-white", "border-t-2", "border-white");
        t.classList.add("text-neutral-400");
      });

      this.classList.add("active", "bg-[#0a0a0a]", "text-white", "border-t-2", "border-white");
      this.classList.remove("text-neutral-400");

      codeTabContents.forEach(content => {
        if (content.id === targetTabId) {
          content.classList.remove("hidden");
          content.classList.add("block");
        } else {
          content.classList.remove("block");
          content.classList.add("hidden");
        }
      });
    });
  });

  const typingText = document.getElementById("tt");

  if (typingText) {
    const strings = [
      "AI/ML Student & Python Developer",
      "Building Intelligent Algorithms",
      "Exploring Neural Networks & Data",
      "Crafting Clean & Scalable Code"
    ];

    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentString = strings[stringIndex];

      if (isDeleting) {
        charIndex--;
        typingText.textContent = currentString.substring(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          stringIndex = (stringIndex + 1) % strings.length;
          setTimeout(typeEffect, 400);
          return;
        }
        setTimeout(typeEffect, 40);
      } else {
        charIndex++;
        typingText.textContent = currentString.substring(0, charIndex);

        if (charIndex === currentString.length) {
          isDeleting = true;
          setTimeout(typeEffect, 2200);
          return;
        }
        setTimeout(typeEffect, 90);
      }
    }

    typeEffect();
  }

  const contactForm = document.getElementById("cf");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameInput = document.getElementById("cn");
      const emailInput = document.getElementById("ce");
      const subjectInput = document.getElementById("cs");
      const messageInput = document.getElementById("cm");

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let isValid = true;

      [nameInput, emailInput, subjectInput, messageInput].forEach(field => {
        if (field) field.style.borderColor = "";
      });

      if (!nameInput || nameInput.value.trim() === "") {
        if (nameInput) nameInput.style.borderColor = "#ef4444";
        isValid = false;
      }

      if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        if (emailInput) emailInput.style.borderColor = "#ef4444";
        isValid = false;
      }

      if (!subjectInput || subjectInput.value.trim() === "") {
        if (subjectInput) subjectInput.style.borderColor = "#ef4444";
        isValid = false;
      }

      if (!messageInput || messageInput.value.trim() === "") {
        if (messageInput) messageInput.style.borderColor = "#ef4444";
        isValid = false;
      }

      if (isValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";
        }

        const formData = new FormData(contactForm);

        fetch("https://formsubmit.co/ajax/saitele1502@gmail.com", {
          method: "POST",
          body: formData,
          headers: { "Accept": "application/json" }
        })
          .then(function (res) { return res.json().catch(function () { return null; }); })
          .then(function (data) {
            if (data && data.success === "true") {
              contactForm.style.display = "none";

              const successDiv = document.createElement("div");
              successDiv.className = "p-8 rounded-2xl border border-neutral-800 bg-[#0a0a0a] text-center space-y-4";
              successDiv.innerHTML = `
                <div class="w-12 h-12 rounded-full border border-neutral-700 bg-white text-black font-bold flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <h3 class="text-xl font-bold text-white">Message Sent Successfully!</h3>
                <p class="text-neutral-400 text-xs max-w-md mx-auto">
                  Thank you for reaching out, ${nameInput.value.trim()}! I will get back to you as soon as possible.
                </p>
              `;

              contactForm.parentNode.appendChild(successDiv);
            } else {
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message 🚀";
              }
              alert((data && data.message) || "Something went wrong. Please try again.");
            }
          })
          .catch(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = "Send Message 🚀";
            }
            alert("Network error. Please try again.");
          });
      }
    });
  }

  const currentYearSpan = document.getElementById("cy");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

});
