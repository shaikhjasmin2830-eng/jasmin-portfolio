// Role switcher
const roles = {
  shopify: ["I set up Shopify stores: products, variants, collections and theme customisation on Online Store 2.0.",
            ["Store setup", "Dawn theme", "Basic Liquid", "Inventory"]],
  web:     ["I work with HTML, CSS, JavaScript and MySQL, so I can help fix, update and maintain websites.",
            ["HTML5 & CSS3", "JavaScript", "MySQL", "Basic SEO"]],
  it:      ["I bring computer networking basics, documentation and email handling to day-to-day user support.",
            ["Networking basics", "Problem solving", "Documentation", "MS Office"]]
};
const pitchBox = document.querySelector(".pitch");
document.querySelectorAll("[data-role]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-role]").forEach(b => b.setAttribute("aria-pressed", b === btn));
  const [text, chips] = roles[btn.dataset.role];
  document.getElementById("pitch").textContent = text;
  document.getElementById("chips").replaceChildren(...chips.map(c => {
    const li = document.createElement("li"); li.textContent = c; return li;
  }));
  pitchBox.classList.remove("swap"); void pitchBox.offsetWidth; pitchBox.classList.add("swap");
}));

// Mobile menu
const menu = document.querySelector(".menu"), links = document.getElementById("links");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", links.classList.toggle("open")));
links.addEventListener("click", e => {
  if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); }
});

// Highlight the current section in the menu
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting)
    links.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + en.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => spy.observe(s));

// Copy email
const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("shaikhjasmin2830@gmail.com");
    copy.textContent = "Email copied";
  } catch {
    copy.textContent = "Select the email above to copy";
  }
  setTimeout(() => copy.textContent = "Copy email", 2500);
});

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Typing line
const typed = document.getElementById("typed");
const lines = ["build Shopify stores.", "design web pages.", "support users with IT.", "love solving problems."];
if (!calm) {
  let line = 0, pos = lines[0].length, step = -1;
  (function tick() {
    pos += step;
    typed.textContent = lines[line].slice(0, pos);
    let wait = step > 0 ? 75 : 35;
    if (step > 0 && pos === lines[line].length) { step = -1; wait = 1600; }
    else if (step < 0 && pos === 0) { step = 1; line = (line + 1) % lines.length; }
    setTimeout(tick, wait);
  })();
}

// Seamless skills strip
const strip = document.querySelector(".marquee div");
strip.innerHTML += strip.innerHTML;

// Sections appear while scrolling
if (!calm) {
  const show = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); show.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll("h2, .about-grid, .skill-grid, .project, .timeline li, .activities").forEach(el => {
    el.classList.add("reveal"); show.observe(el);
  });
}

// Progress bar and back-to-top button
const bar = document.querySelector(".progress"), up = document.querySelector(".top");
addEventListener("scroll", () => {
  bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
  up.classList.toggle("show", scrollY > 600);
}, { passive: true });

// Photo follows the mouse a little
const hero = document.querySelector(".hero"), portrait = document.querySelector(".portrait");
if (!calm && matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("mousemove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    portrait.style.transform = `translate(${x * 18}px, ${y * 12}px)`;
  });
}

// Light / dark theme
const theme = document.querySelector(".theme");
const setTheme = dark => {
  document.documentElement.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", dark);
};
try { setTheme(localStorage.getItem("theme") === "dark"); } catch {}
theme.addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("dark");
  setTheme(dark);
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
});

// Contact form opens the visitor's email app
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(e.target);
  location.href = "mailto:shaikhjasmin2830@gmail.com?subject=" + encodeURIComponent("Portfolio enquiry from " + data.get("name")) +
    "&body=" + encodeURIComponent(data.get("message"));
});
