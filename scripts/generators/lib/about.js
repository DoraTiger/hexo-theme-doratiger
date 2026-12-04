"use strict";

module.exports = function (locals) {
    const theme_config = this.theme.config;

    if (theme_config.about.enable !== false) {
        const pages = locals.pages.toArray();
        const aboutPage = pages.find(page => page.type === "about")
            || pages.find(page => page.path === "about/index.html" || page.path === "about/");
        return {
            path: "about/index.html",
            data: aboutPage,
            layout: ["about"],
        };
    }
};
