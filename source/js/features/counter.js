const { api, metric } = document.getElementById("site-counter").dataset;
const siteValue = document.getElementById("counter-value");
const pageValue = document.getElementById("page-counter-value");

function visitorId() {
    const match = document.cookie.match(/(?:^|;\s*)dtc_uid=([^;]+)/);
    if (match) return match[1];
    const id = crypto.randomUUID();
    document.cookie = `dtc_uid=${id}; max-age=31536000; path=/; SameSite=Lax`;
    return id;
}

function countLocally() {
    // Older versions stored true for each visited path, which counts as one visit.
    const visits = JSON.parse(localStorage.getItem("dtc_visited") || "{}");
    const path = location.pathname;
    visits[path] = Number(visits[path] || 0) + 1;
    localStorage.setItem("dtc_visited", JSON.stringify(visits));
    document.getElementById("counter-local").hidden = false;
    siteValue.textContent = metric === "uv" ? 1 : Object.values(visits).reduce((sum, n) => sum + Number(n), 0);
    if (pageValue) pageValue.textContent = metric === "uv" ? 1 : visits[path];
}

async function count() {
    if (api) {
        try {
            const endpoint = new URL(api, location.href);
            endpoint.searchParams.set("page", location.pathname);
            endpoint.searchParams.set("uid", visitorId());
            const response = await fetch(endpoint);
            if (response.ok) {
                const counts = await response.json();
                siteValue.textContent = counts[`site_${metric}`] ?? "-";
                if (pageValue) pageValue.textContent = counts[`page_${metric}`] ?? "-";
                return;
            }
        } catch {
            // No response from the configured counter. Show this browser's counts.
        }
    }
    try {
        countLocally();
    } catch {
        // Storage can be disabled by the reader. Leave the placeholders in place.
    }
}

count();
