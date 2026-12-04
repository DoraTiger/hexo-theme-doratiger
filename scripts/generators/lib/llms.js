'use strict';

const { parseDocument, DomUtils } = require('htmlparser2');
const { getThemeConfig } = require('../../utils/theme');
const { resolve, routeUrl, policy } = require('../../utils/canonical');
const postPassword = require('../../utils/post-password');

const html = node => DomUtils.getOuterHTML(node, { encodeEntities: 'utf8' });
const label = text => text.replace(/[[\]\\]/g, '\\$&').replace(/[\r\n]+/g, ' ');
const codeFence = (code, min) => {
    const runs = code.match(/`+/g) || [];
    return '`'.repeat(runs.reduce((length, run) => Math.max(length, run.length + 1), min));
};

function inline(node) {
    if (node.type === 'text') return html(node).replace(/[\\*`_[\]]/g, '\\$&');
    const attrs = node.attribs || {};
    if (node.name === 'img' && attrs.src) return `![${label(attrs.alt || '')}](<${attrs.src}>)`;
    if (node.name === 'a' && attrs.href) return `[${node.children.map(inline).join('')}](<${attrs.href}>)`;
    if (node.name === 'code') {
        const code = DomUtils.textContent(node);
        const fence = codeFence(code, 1);
        const pad = /^[` ]|[` ]$/.test(code) && /\S/.test(code) ? ' ' : '';
        return fence + pad + code + pad + fence;
    }
    return html(node);
}

function fencedCode(node, language) {
    // textContent preserves spaces in code; Hexo's table highlighter uses <br> for newlines.
    const codeText = child => child.name === 'br' ? '\n' :
        child.children ? child.children.map(codeText).join('') : DomUtils.textContent(child);
    const value = codeText(node);
    const fence = codeFence(value, 3);
    return fence + language + '\n' + value.replace(/\n$/, '') + '\n' + fence;
}

function block(node) {
    if (node.name === 'p') {
        // Keep literal paragraph text from becoming a heading, list or code fence.
        return node.children.map(inline).join('')
            .replace(/^( {0,3})([#+=>~-])/gm, '$1\\$2')
            .replace(/^( {0,3}\d{1,9})([.)])(?=\s|$)/gm, '$1\\$2');
    }
    if (/^h[1-6]$/.test(node.name)) return '#'.repeat(Number(node.name[1])) + ' ' + node.children.map(inline).join('');
    if (node.name === 'pre') {
        // Theme highlighting puts copy controls and line numbers alongside <code>.
        const code = DomUtils.findOne(child => child.name === 'code', node.children);
        const language = code?.attribs.class?.match(/(?:^|\s)language-([\w+#.-]+)/)?.[1] || '';
        return fencedCode(code || node, language);
    }
    if (node.name === 'figure') {
        const classes = (node.attribs.class || '').split(/\s+/);
        if (classes.includes('highlight')) {
            const cell = DomUtils.findOne(child => child.name === 'td' && child.attribs.class === 'code', node.children);
            if (cell) {
                const caption = node.children.find(child => child.name === 'figcaption');
                const language = classes.find(value => value !== 'highlight' && /^[\w+#.-]+$/.test(value)) || '';
                return (caption ? caption.children.map(inline).join('') + '\n\n' : '') + fencedCode(cell, language);
            }
        }
    }
    return html(node);
}

// Extract from the published body so that Hexo tags and content filters have
// already run. Markdown permits HTML blocks for tables and other rich content.
function markdown(body, base) {
    const document = parseDocument(body);
    for (const comment of DomUtils.find(node => node.type === 'comment', document.children, true, Infinity)) DomUtils.removeElement(comment);
    for (const element of DomUtils.findAll(() => true, document.children)) {
        if (['script', 'style', 'iframe', 'form'].includes(element.name)) {
            DomUtils.removeElement(element);
            continue;
        }
        for (const key of Object.keys(element.attribs)) {
            if (/^on|^data-/i.test(key)) delete element.attribs[key];
        }
        for (const key of ['href', 'src']) {
            if (!element.attribs[key]) continue;
            try { element.attribs[key] = new URL(element.attribs[key], base).href; }
            catch { delete element.attribs[key]; }
        }
    }
    return document.children.map(block).filter(value => value.trim()).join('\n\n');
}

module.exports = function (locals) {
    const theme = getThemeConfig(this);
    if (theme.llms?.enable !== true) return;
    const base = policy(this.config, theme).currentBase;
    const files = [];
    const links = [];
    locals.posts.sort('-date').forEach(post => {
        if (post.published === false || post.llms === false || post.hidden || !post.content || postPassword(post, theme.encrypt)) return;
        const { canonical, current, excluded } = resolve(this.config, theme, post);
        if (!current || excluded || (canonical && canonical !== current) || post.canonical === false) return;
        const route = post.path.endsWith('/') ? post.path + 'index.md' : post.path.replace(/\.html$/, '') + '.md';
        const url = routeUrl(this.config, base, route);
        const title = label(String(post.title || current));
        files.push({ path: route, data: '# ' + title + '\n\n<' + current + '>\n\n' + markdown(post.content, current) + '\n' });
        links.push('- [' + title + '](<' + url + '>)');
    });
    if (links.length) {
        const heading = this.theme.i18n.__([].concat(this.config.language || [], this.theme.i18n.languages, this.theme.i18n.list()))('archives.title');
        files.push({ path: 'llms.txt', data: '# ' + this.config.title + '\n\n## ' + heading + '\n\n' + links.join('\n') + '\n' });
    }
    return files;
};
