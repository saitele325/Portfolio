document.addEventListener("DOMContentLoaded", function () {

  const scrollProgressBar = document.getElementById("sp");

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    const scrollableDistance = scrollHeight - clientHeight;

    if (scrollableDistance <= 0) {
      scrollProgressBar.style.width = "0%";
      return;
    }

    const percentage = (scrollTop / scrollableDistance) * 100;
    scrollProgressBar.style.width = percentage + "%";
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  const revealElements = document.querySelectorAll(
    ".ru, .rl, .rr"
  );

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("rv");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  const sections = document.querySelectorAll(
    "section[id]"
  );

  const navbarLinks = document.querySelectorAll(".nl");
  const mobileNavbarLinks = document.querySelectorAll(".nml");

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute("id");

          navbarLinks.forEach(function (link) {
            link.classList.remove("active");
            var linkHref = link.getAttribute("href");
            if (linkHref && linkHref.substring(1) === currentId) {
              link.classList.add("active");
            }
          });

          mobileNavbarLinks.forEach(function (link) {
            link.classList.remove("active");
            var linkHref = link.getAttribute("href");
            if (linkHref && linkHref.substring(1) === currentId) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

});
