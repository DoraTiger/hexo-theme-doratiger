"use strict";

function splitSuffix(value) {
    const match = String(value || "").match(/^([^?#]*)(.*)$/);
    return { pathname: match ? match[1] : "", suffix: match ? match[2] : "" };
}

function localLogicalPath(value, pagePath = "") {
    if (!value || /^(?:[a-z][a-z\d+.-]*:|\/\/|[?#])/i.test(value)) return "";
    try {
        const url = new URL(value, `https://doratiger.invalid/${pagePath}`);
        if (url.origin !== "https://doratiger.invalid") return "";
        return decodeURIComponent(url.pathname).replace(/^\/+/, "");
    } catch {
        return "";
    }
}

function rewriteSrcset(value, replace) {
    return String(value || "").split(",").map((candidate) => {
        const match = candidate.match(/^(\s*)(\S+)([\s\S]*)$/);
        if (!match) return candidate;
        return `${match[1]}${replace(match[2])}${match[3]}`;
    }).join(",");
}

module.exports = { localLogicalPath, rewriteSrcset, splitSuffix };
