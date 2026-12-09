// vision/subscribe.js developed by Bob Tianqi Wei
document.querySelectorAll(".vision-subscribe").forEach((section) => {
  function styleWidget() {
    const host = section.querySelector(":scope > div > div");
    const form = host?.shadowRoot?.querySelector("form");
    const button = form?.querySelector('button[type="submit"]');
    if (!button) return false;

    const titleFont = "Montserrat, sans-serif";
    const bodyFont = '"Open Sans", sans-serif';
    form.style.fontFamily = bodyFont;
    const heading = form.querySelector(".hd");
    if (heading) heading.style.fontFamily = titleFont;
    const email = form.querySelector('input[type="email"]');
    if (email) email.style.fontFamily = bodyFont;
    button.style.fontFamily = titleFont;
    button.style.fontWeight = "400";

    // SendRSS sets its confirmation color inline after a successful submission.
    const statusStyle = document.createElement("style");
    statusStyle.textContent = '.row[style*="display: none"] + .msg { color: var(--theme-text) !important; }';
    host.shadowRoot.append(statusStyle);

    const credit = form.querySelector(".brand");
    if (credit) {
      credit.style.textAlign = "center";
      credit.style.color = "var(--theme-muted)";
    }
    const creditLink = credit?.querySelector("a");
    if (creditLink) creditLink.style.color = "inherit";
    return true;
  }

  if (styleWidget()) return;

  const observer = new MutationObserver(() => {
    if (styleWidget()) observer.disconnect();
  });
  observer.observe(section, { childList: true, subtree: true });
});
