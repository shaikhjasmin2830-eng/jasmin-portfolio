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
