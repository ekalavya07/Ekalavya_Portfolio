// ================= HELPER =================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ================= PRELOADER =================
window.addEventListener("load", () => {
  const preloader = $("#preloader");
  if (preloader) {
    setTimeout(() => preloader.classList.add("hidden"), 600);
  }
});

// ================= SCROLL PROGRESS =================
const progressBar = $("#scroll-progress");
window.addEventListener("scroll", () => {
  if (!progressBar) return;
  const scroll = document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  progressBar.style.width = (scroll / height) * 100 + "%";
});

// ================= NAVBAR SCROLL =================
const navbar = $("#navbar");
window.addEventListener("scroll", () => {
  if (!navbar) return;
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ================= HAMBURGER MENU =================
const hamburger = $("#hamburger");
const navLinks = $("#nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("active");
  });

  $$(".nav-link").forEach(link =>
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("active");
    })
  );
}

// ================= THEME TOGGLE =================
const themeToggle = $("#theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-mode");
    document.body.classList.toggle("dark-mode", !isLight);

    localStorage.setItem("theme", isLight ? "light" : "dark");
  });

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    document.body.classList.remove("dark-mode");
  }
}

// ================= TYPING EFFECT =================
const typedText = $("#typed-text");

if (typedText) {
  const roles = [
    "AI/ML Developer",
    "Python Developer",
    "Data Enthusiast",
    "Software Developer"
  ];

  let i = 0, j = 0;
  let deleting = false;

  function type() {
    const word = roles[i];
    typedText.textContent = deleting
      ? word.substring(0, j--)
      : word.substring(0, j++);

    if (!deleting && j === word.length) {
      deleting = true;
      setTimeout(type, 1000);
    } else if (deleting && j === 0) {
      deleting = false;
      i = (i + 1) % roles.length;
      setTimeout(type, 300);
    } else {
      setTimeout(type, deleting ? 50 : 100);
    }
  }

  type();
}

// ================= SCROLL REVEAL =================
const revealEls = $$(".reveal-up, .reveal-left, .reveal-right");

if (revealEls.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  revealEls.forEach(el => observer.observe(el));
}

// ================= SKILL BAR =================
const skillBars = $$(".skill-fill");

if (skillBars.length) {
  const skillObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.getAttribute("data-width");
        entry.target.style.width = w + "%";
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObs.observe(bar));
}

// ================= ACTIVE NAV =================
const sections = $$("section[id]");
const navLinksAll = $$(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;

    if (window.scrollY >= top && window.scrollY < bottom) {
      current = sec.id;
    }
  });

  navLinksAll.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ================= BACK TO TOP =================
const backBtn = $("#back-to-top");

if (backBtn) {
  window.addEventListener("scroll", () => {
    backBtn.classList.toggle("visible", window.scrollY > 300);
  });

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ================= CONTACT FORM =================
const form = $("#contact-form");
const status = $("#form-status");

if (form && status) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = $("#fname").value.trim();
    const email = $("#femail").value.trim();
    const subject = $("#fsubject").value.trim();
    const message = $("#fmsg").value.trim();

    if (!name || !email || !subject || !message) {
      status.textContent = "Please fill all fields!";
      status.className = "form-status error";
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      status.textContent = "Enter a valid email!";
      status.className = "form-status error";
      return;
    }

    status.textContent = "Message sent successfully!";
    status.className = "form-status success";

    form.reset();
  });
}