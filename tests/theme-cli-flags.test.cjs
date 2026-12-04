'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');

test('Hexo CLI validates boolean flags before overwriting theme settings or updating Algolia', t => {
    const theme = path.resolve(__dirname, '..');
    const host = process.env.HEXO_HOST_DIR || path.resolve(theme, '../..');
    const site = fs.mkdtempSync(path.join(os.tmpdir(), 'theme-cli-flags-'));
    t.after(() => fs.rmSync(site, { recursive: true, force: true }));
    fs.mkdirSync(path.join(site, 'themes'));
    fs.symlinkSync(theme, path.join(site, 'themes/hexo-theme-doratiger'));
    for (const name of ['package.json', 'node_modules']) fs.symlinkSync(path.join(host, name), path.join(site, name));
    fs.writeFileSync(path.join(site, '_config.yml'), 'theme: hexo-theme-doratiger\nlanguage: en\nurl: https://example.test\n');

    const settings = path.join(site, '_config.hexo-theme-doratiger.yml');
    const legacy = path.join(site, 'source/_data/doratiger_config.yml');
    const custom = JSON.stringify({ search: { enable: true, type: 'algolia', algolia: {
        app_id: 'fixture', api_key: 'write-fixture', search_key: 'read-fixture', index_name: 'fixture',
    } } });
    fs.writeFileSync(settings, custom);
    const template = fs.readFileSync(path.join(theme, '_config.yml'), 'utf8');

    // An accidentally live indexing run must be detectable without contacting Algolia.
    const stub = path.join(site, 'offline-algolia.cjs');
    fs.writeFileSync(stub, `require.cache[require.resolve('algoliasearch')] = {
        exports: { algoliasearch() { throw new Error('UNEXPECTED_INDEX_WRITE'); } }
    };\n`);
    function cli(expected, ...args) {
        const result = spawnSync(process.execPath, ['--require', stub, path.join(host, 'node_modules/hexo/bin/hexo'), ...args], {
            cwd: site, encoding: 'utf8', timeout: 30000,
        });
        assert.ifError(result.error);
        const output = result.stdout + result.stderr;
        assert.equal(result.status, expected, output);
        assert.doesNotMatch(output, /UNEXPECTED_INDEX_WRITE/);
        return output;
    }

    cli(0, 'themeinit', '--force=false', '-l', 'false');
    assert.equal(fs.readFileSync(settings, 'utf8'), custom);
    assert.equal(fs.existsSync(legacy), false);
    assert.match(cli(2, 'themeinit', '--force=typo', '--legacy'), /--force/);
    assert.equal(fs.readFileSync(settings, 'utf8'), custom);
    assert.equal(fs.existsSync(legacy), false);

    assert.match(cli(2, 'algolia', 'github', '--all=false'), /--target/);
    assert.match(cli(0, 'algolia', '-d'), /dry-run mode/);
    assert.match(cli(2, 'algolia', '--dry-run=typo'), /--dry-run/);
    assert.match(cli(2, 'algolia', '--dry-run=false', '-d'), /Conflicting values for --dry-run/);

    cli(0, 'themeinit', '-f', '--legacy=true');
    assert.equal(fs.readFileSync(settings, 'utf8'), template);
    assert.equal(fs.readFileSync(legacy, 'utf8'), template);
});
