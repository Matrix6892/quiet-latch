// The examples are static. Show every outcome when scripting is unavailable.
const ru = document.documentElement.lang === "ru";

for (const demo of document.querySelectorAll("[data-demo]")) {
  const cases = Array.from(demo.querySelectorAll("[data-choice]"));
  const controls = document.createElement("div");
  controls.className = "selector";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", demo.querySelector("summary").textContent);
  const results = demo.querySelector(".results");
  results.setAttribute("aria-live", "polite");
  results.before(controls);
  function select(index) {
    cases.forEach((item, i) => {
      item.hidden = i !== index;
      controls.children[i].setAttribute("aria-pressed", String(i === index));
    });
  }
  cases.forEach((item, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.dataset.choice;
    button.addEventListener("click", () => select(i));
    controls.append(button);
  });
  select(0);
}

for (const block of document.querySelectorAll("[data-copy]")) {
  const button = document.createElement("button");
  const label = ru ? "Скопировать" : "Copy";
  button.className = "copy";
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-live", "polite");
  block.after(button);
  let reset;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(block.textContent);
      button.textContent = ru ? "Скопировано" : "Copied";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(block);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = ru ? "Скопируйте выделенный текст" : "Copy the selected text";
    }
    reset = setTimeout(() => { button.textContent = label; }, 3000);
  });
}

function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!(target instanceof HTMLDetailsElement)) return;
  target.open = true;
  target.scrollIntoView({ block: "start" });
}

for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", () => reveal(link.hash));
}
window.addEventListener("hashchange", () => reveal(location.hash));
reveal(location.hash);
