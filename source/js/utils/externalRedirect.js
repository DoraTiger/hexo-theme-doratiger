const initExternalRedirect = () => {
    const redirectPath = document.documentElement.dataset.redirectPath;
    if (!redirectPath) return;

    document.addEventListener("click", (event) => {
        const link = event.target.closest("a.external-link[data-redirect]");
        if (!link) return;
        event.preventDefault();
        window.location.assign(`${redirectPath}?url=${encodeURIComponent(link.href)}`);
    }, { capture: true });
};

function initConfirmation() {
    const button = document.getElementById("redirect-button");
    if (!button) return;

    const raw = new URLSearchParams(window.location.search).get("url");
    document.getElementById("redirect-link").textContent = raw || "";
    let target;
    try {
        target = new URL(raw);
    } catch {
        return;
    }
    if (target.protocol !== "http:" && target.protocol !== "https:") return;
    button.disabled = false;
    button.addEventListener("click", () => window.location.assign(target.href));
}

initExternalRedirect();
initConfirmation();

export { initExternalRedirect };
