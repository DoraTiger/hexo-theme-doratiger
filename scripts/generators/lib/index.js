"use strict";

const pagination = require("hexo-pagination");

module.exports = function (locals) {
    const config = this.config;
    const settings = config.index_generator || {};
    const posts = locals.posts.sort(settings.order_by || "-date");
    posts.data.sort((a, b) => (b.sticky || 0) - (a.sticky || 0));

    const paginationDir = settings.pagination_dir || config.pagination_dir || "page";
    return pagination(settings.path || "", posts, {
        format: paginationDir + "/%d/",
        layout: settings.layout || ["index", "archive"],
        data: { __index: true },
        perPage: settings.per_page ?? config.per_page ?? 10,
    });
};
