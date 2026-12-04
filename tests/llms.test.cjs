'use strict';
// Exercise the real Hexo post-render, generator and target-override lifecycle.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const theme = path.resolve(__dirname, '..');
const host = process.env.HEXO_HOST_DIR || path.resolve(theme, '../..');
const site = fs.mkdtempSync(path.join(os.tmpdir(), 'doratiger-llms-'));
const output = path.join(site, 'public');
const config = { title: 'Example', url: 'https://primary.example/blog', root: '/blog/', permalink: ':title/', theme: 'hexo-theme-doratiger' };
const settings = { encrypt: { enable: true, tags: [{ name: 'protected', password: 'tag password' }] } };
const write = (name, data) => {
    const file = path.join(site, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, typeof data === 'string' ? data : JSON.stringify(data));
};
function cli(...args) {
    const result = spawnSync(process.execPath, [path.join(host, 'node_modules/hexo/bin/hexo'), ...args], { cwd: site, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.doesNotMatch(result.stdout + result.stderr, /\b(?:ERROR|FATAL)\b/);
}
function post(title, fields = {}, body = 'Public body.') {
    write('source/_posts/' + title + '.md', '---\n' + JSON.stringify({ title, date: '2025-01-01', ...fields }) + '\n---\n' + body);
}
function build() {
    write('_config.hexo-theme-doratiger.yml', settings);
    cli('clean');
    cli('generate', '--draft');
}
const read = (dir, route) => fs.readFileSync(path.join(dir, route), 'utf8');
try {
    fs.mkdirSync(path.join(site, 'themes'));
    fs.symlinkSync(theme, path.join(site, 'themes', config.theme));
    for (const file of ['node_modules', 'package.json', 'package-lock.json']) {
        fs.symlinkSync(path.join(host, file), path.join(site, file));
    }
    write('_config.yml', config);
    post('guide', { sitemap: false }, [
        '[manual](../docs/) and ![diagram](./flow.png)',
        '', '\\# literal heading', '', '\\- literal list', '', '1\\. literal number',
        '', '```js', 'const value = "a < b";', '```',
    ].join('\n'));
    post('private', { password: 'individual password' });
    post('tagged', { tags: ['protected'] }, 'tagged private body');
    post('omitted', { llms: false });
    post('hidden', { hidden: true });
    post('alias', { canonical: 'https://primary.example/blog/guide/' });
    write('source/_drafts/draft.md', '---\ntitle: draft\n---\nDraft only.');
    build();
    assert.ok(fs.existsSync(path.join(output, 'guide/index.html')));
    for (const route of ['llms.txt', 'guide/index.md']) assert.ok(!fs.existsSync(path.join(output, route)));

    settings.llms = { enable: true };
    build();
    const catalog = read(output, 'llms.txt');
    const edition = read(output, 'guide/index.md');
    assert.ok(catalog.includes('https://primary.example/blog/guide/index.md'));
    assert.doesNotMatch(read(output, 'sitemap.xml'), /\/guide\//);
    assert.match(edition, /\[manual\]\(<?https:\/\/primary\.example\/blog\/docs\/?>?\)/);
    assert.match(edition, /!\[diagram\]\(<?https:\/\/primary\.example\/blog\/guide\/flow\.png>?\)/);
    for (const line of ['\\# literal heading', '\\- literal list', '1\\. literal number']) {
        assert.ok(edition.split('\n').includes(line), line);
    }
    assert.match(edition, /(?:`{3,}|~{3,})[^\n]*\nconst value = "a < b";\n(?:`{3,}|~{3,})/);
    assert.match(read(output, 'tagged/index.html'), /class="hexo-encrypt"/);
    assert.ok(fs.existsSync(path.join(output, 'draft/index.html')), 'draft is visible to this preview build');
    for (const slug of ['private', 'tagged', 'omitted', 'hidden', 'alias', 'draft']) {
        assert.ok(!catalog.includes('/' + slug + '/'), slug + ' listed');
        assert.ok(!fs.existsSync(path.join(output, slug, 'index.md')), slug + ' exported');
    }

    settings.canonical = { enable: true, base_url: config.url };
    settings.multi_deploy = { enable: true, targets: { mirror: { config: 'mirror.yml', publish: { type: 'git', repo: path.join(site, 'unused.git'), branch: 'pages' } } } };
    write('_config.hexo-theme-doratiger.yml', settings);
    write('mirror.yml', { site: { url: 'https://mirror.example/overseas', root: '/overseas/' } });
    cli('multi-generate', 'mirror');
    const runtime = path.join(site, 'plugins/multi_deploy');
    const latest = JSON.parse(read(runtime, 'latest/mirror.json'));
    const artifact = path.join(runtime, latest.directory, 'artifact');
    assert.ok(fs.existsSync(path.join(artifact, 'guide/index.html')));
    assert.ok(!fs.existsSync(path.join(artifact, 'llms.txt')));
    assert.ok(!fs.existsSync(path.join(artifact, 'guide/index.md')));
    post('local', { canonical: 'https://mirror.example/overseas/local/' });
    cli('multi-generate', 'mirror');
    const updated = JSON.parse(read(runtime, 'latest/mirror.json'));
    const mirror = path.join(runtime, updated.directory, 'artifact');
    assert.match(read(mirror, 'llms.txt'), /https:\/\/mirror\.example\/overseas\/local\/index\.md/);
    assert.ok(!fs.existsSync(path.join(mirror, 'guide/index.md')));
    assert.match(read(mirror, 'local/index.md'), /Public body\./);
    console.log('PASS: Markdown editions, protected/draft posts, subpaths and mirror isolation.');
} finally {
    fs.rmSync(site, { recursive: true, force: true });
}
