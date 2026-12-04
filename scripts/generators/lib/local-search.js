"use strict";

const { searchVisibility } = require("../../utils/posts");
const { policy, routeUrl } = require("../../utils/canonical");
const { stripHTML } = require("hexo-util");
const { getThemeConfig } = require("../../utils/theme.js");

/**
 * 本地搜索索引生成器
 * 生成 JSON 格式的搜索索引，前端 JS 直接搜索
 */
module.exports = function (locals) {
    const theme = getThemeConfig(this);

    if (!theme.search || !theme.search.enable || theme.search.type !== "local") return;

    const searchConfig = theme.search.local || {};
    const defaultFields = ["post", "page"];
    const normalizeFieldList = (value) => {
        const list = Array.isArray(value)
            ? value
            : typeof value === "string"
                ? [value]
                : [];

        const normalized = list
            .map((item) => String(item || "").trim().toLowerCase())
            .filter((item) => item === "post" || item === "page");

        return Array.from(new Set(normalized));
    };

    const configuredFields = normalizeFieldList(searchConfig.field);
    const fields = configuredFields.length ? configuredFields : defaultFields;
    const includeContent = searchConfig.content === true;
    const rawContentMaxLength = parseInt(searchConfig.content_max_length, 10);
    const contentMaxLength = Number.isFinite(rawContentMaxLength) && rawContentMaxLength > 0
        ? rawContentMaxLength
        : 5000;
    const rawPath = searchConfig.path;
    const indexPath = Array.isArray(rawPath)
        ? rawPath[0]
        : typeof rawPath === "string"
            ? rawPath
            : "search.json";
    const normalizedIndexPath = (indexPath || "search.json").replace(/^\/+/, "");
    const base = policy(this.config, theme).currentBase;
    const index = [];
    const indexedUrls = new Set();
    const plainText = value => stripHTML(value || "").replace(/\s+/g, " ").trim();

    const addEntry = (entry, kind) => {
        const visibility = searchVisibility(entry, theme.encrypt);
        if (visibility === "none") return;
        const url = routeUrl(this.config, base, entry.path);
        if (indexedUrls.has(url)) return;
        indexedUrls.add(url);

        const item = { title: entry.title || "", url, excerpt: "" };
        if (kind === "post") {
            item.date = entry.date.toISOString();
            item.updated = entry.updated ? entry.updated.toISOString() : "";
            item.tags = (entry.tags || []).map(tag => tag.name);
            item.categories = (entry.categories || []).map(category => category.name);
        }
        if (visibility === "full") {
            item.excerpt = plainText(entry.excerpt || entry.content).slice(0, 200);
            if (includeContent) item.content = plainText(entry.content).slice(0, contentMaxLength);
        }
        index.push(item);
    };

    if (fields.includes("post")) locals.posts.sort("-date").forEach(post => addEntry(post, "post"));
    if (fields.includes("page")) locals.pages.forEach(page => addEntry(page, "page"));

    return {
        path: normalizedIndexPath,
        data: JSON.stringify({
            schemaVersion: 1,
            generatedAt: new Date().toISOString(),
            items: index,
        }),
    };
};
