"use strict";
const { createHash } = require('node:crypto');
const postPassword = require('./post-password');
const { getThemeConfig } = require('./theme');
const { policy, routeUrl } = require('./canonical');

const publicMetadata = new Set(['title', 'path', 'permalink', 'slug', 'date', 'updated', 'tags', 'categories', 'layout']);

function searchVisibility(post, encrypt) {
    if (post.published === false || post.search === false) return 'none';
    if (!postPassword(post, encrypt)) return 'full';
    return post.search === true ? 'metadata' : 'none';
}

function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => acc && acc[part], obj);
}

function resolveTagsAndCategories(field) {
    return field.map((field) => {
        return {
            name: field.name,
            path: field.path,
        };
    });
}

const getPostsWithFields = (hexo, fields) => {
    const theme = getThemeConfig(hexo);
    const base = policy(hexo.config, theme).currentBase;
    const posts = [];
    hexo.locals.get('posts').sort('date').forEach(post => {
        const visibility = searchVisibility(post, theme.encrypt);
        if (visibility === 'none') return;
        const indexFields = visibility === 'metadata' ? fields.filter(field => publicMetadata.has(field)) : fields;
        // Database IDs change in clean/isolated builds. Source-relative paths
        // remain stable across domain, permalink, title and content changes.
        if (typeof post.source !== 'string' || !post.source) throw new Error('Missing post source for search identity');
        const objectID = createHash('sha256').update('post\0' + post.source.replace(/\\/g, '/')).digest('hex');
        posts.push({
            ...indexFields.reduce((acc, field) => {
                const value = field === 'permalink' ? routeUrl(hexo.config, base, post.path) : getNestedValue(post, field);
                if (value !== undefined) {
                    if (field === "tags" || field === "categories") {
                        acc[field] = resolveTagsAndCategories(value);
                    } else {
                        acc[field] = value;
                    }
                }
                return acc;
            }, {}),
            objectID,
        });
    });
    return posts;
};
module.exports = {
    searchVisibility,
    getPostsWithFields,
};
