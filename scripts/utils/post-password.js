'use strict';

// Hexo supplies tag names or Tag documents depending on the rendering stage.
module.exports = function postPassword(post, encrypt) {
    if (post.password) return post.password;
    if (!encrypt?.enable || !encrypt.tags?.length) return;
    const names = (post.tags || []).map(tag => typeof tag === 'string' ? tag : tag.name);
    return encrypt.tags.find(rule => names.includes(rule.name))?.password;
};
