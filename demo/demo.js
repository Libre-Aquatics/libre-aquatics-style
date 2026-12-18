// Demo page controls. An external file, not inline, so the page works under a strict
// Content-Security-Policy such as a Chrome extension's.
const root = document.documentElement;
const themeSelect = document.getElementById("theme");
const previewButton = document.getElementById("preview");
const previewSheet = document.getElementById("print-preview");

// demo/index.html#light or #dark opens in that theme.
const fromHash = location.hash.slice(1);
if (fromHash === "light" || fromHash === "dark") {
  themeSelect.value = fromHash;
  root.dataset.theme = fromHash;
}

themeSelect.addEventListener("change", () => {
  if (themeSelect.value) root.dataset.theme = themeSelect.value;
  else delete root.dataset.theme;
  renderSwatches();
});

previewButton.addEventListener("click", () => {
  const on = previewButton.getAttribute("aria-pressed") !== "true";
  previewButton.setAttribute("aria-pressed", String(on));
  previewSheet.media = on ? "all" : "not all";
  document.body.classList.toggle("demo-paper", on);
  renderSwatches();
});

document.getElementById("print").addEventListener("click", () => {
  window.print();
});

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", renderSwatches);

function renderSwatches() {
  const list = document.getElementById("swatches");
  const styles = getComputedStyle(root);
  // Computed styles list custom properties in current browsers. Style sheet rules are
  // the fallback; browsers hide those for pages opened from file://.
  const fromSheets = () =>
    [...document.styleSheets]
      .flatMap((sheet) => {
        try {
          return [...sheet.cssRules];
        } catch {
          return [];
        }
      })
      .flatMap((rule) => (rule.style ? [...rule.style] : []));
  let names = [...styles].filter((prop) => prop.startsWith("--la-color-"));
  if (names.length === 0) names = fromSheets().filter((prop) => prop.startsWith("--la-color-"));
  list.replaceChildren(
    ...[...new Set(names)].sort().map((name) => {
      const item = document.createElement("li");
      const chip = document.createElement("span");
      chip.className = "demo-chip";
      chip.style.background = `var(${name})`;
      const label = document.createElement("span");
      label.textContent = `${name.replace("--la-color-", "")} ${styles.getPropertyValue(name).trim()}`;
      item.append(chip, label);
      return item;
    }),
  );
}

renderSwatches();
