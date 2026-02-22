const VAULT_URL = "http://127.0.0.1:5001/"; // 🔁 Change this to your actual vault URL

function injectIcon(input) {
  if (input.dataset.vaultInjected) return;
  input.dataset.vaultInjected = "true";

  const wrapper = document.createElement("div");
  wrapper.className = "vault-wrapper";

  input.parentNode.insertBefore(wrapper, input);
  wrapper.appendChild(input);

  const btn = document.createElement("button");
  btn.className = "vault-btn";
  btn.title = "Open Password Vault";
  btn.innerHTML = `<img src="${chrome.runtime.getURL('logoiconsmall.png')}" width="16" height="16" />`;

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(VAULT_URL, "_blank");
  });

  wrapper.appendChild(btn);
}

function scanInputs() {
  const inputs = document.querySelectorAll(
    'input[type="text"], input[type="email"], input[type="password"], input:not([type])'
  );
  inputs.forEach(injectIcon);
}

// Run on load
scanInputs();

// Watch for dynamically added inputs (SPAs, etc.)
const observer = new MutationObserver(() => scanInputs());
observer.observe(document.body, { childList: true, subtree: true });