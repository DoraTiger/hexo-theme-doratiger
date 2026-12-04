"use strict";

const { loadResource } = require("../../utils/loadResource");

// These scripts run directly after the page's comment container.
module.exports = function () {
    const { comment, resource } = this.theme;
    const config = comment[comment.type];
    if (!config) return "";
    const inline = value => JSON.stringify(value).replace(/</g, "\\u003c");
    let init;
    switch (comment.type) {
        case "gitment": {
            const { owner, repo, client_id, client_secret } = config;
            init = `new Gitment(${inline({ owner, repo, oauth: { client_id, client_secret } })}).render('comment-container');`;
            break;
        }
        case "twikoo":
            init = `twikoo.init(${inline({ el: "#comment-container", envId: config.envId })});`;
            break;
        case "valine": {
            const { appId, appKey, placeholder } = config;
            init = `new Valine(${inline({ el: "#comment-container", appId, appKey, placeholder })});`;
            break;
        }
        default:
            return "";
    }
    const assets = ["css", "js", "script"].map(type =>
        loadResource(resource[comment.type], type, resource.enable_cdn, path => this.url_for(path))
    );
    return [...assets, `<script>${init}</script>`].filter(Boolean).join("\n");
};
