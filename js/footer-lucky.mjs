// js/footer-lucky.mjs developed by Bob Tianqi Wei
import links from "../content/lucky-links.mjs";

if (links.length > 0) {
  document.querySelectorAll(".footer-lucky").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      const link = links[Math.floor(Math.random() * links.length)];
      window.open(link, "_blank", "noopener");
    });
  });
}
