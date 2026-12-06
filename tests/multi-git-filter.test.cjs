'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { randomBytes } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { publish } = require('../scripts/utils/multi-deploy/publishers/git');
const { tree, digest } = require('../scripts/utils/multi-deploy/files');

(async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'multi-git-filter-'));
    const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    try {
        const old = path.join(root, 'old'), repo = path.join(root, 'remote.git');
        const artifact = path.join(root, 'artifact'), work = path.join(root, 'work');
        for (const p of [old, artifact, work]) fs.mkdirSync(p);
        git(old, 'init', '-q');
        git(old, 'config', 'user.name', 'Test');
        git(old, 'config', 'user.email', 'test@example.test');
        fs.writeFileSync(path.join(old, 'removed.bin'), randomBytes(3 * 1024 * 1024));
        const html = randomBytes(16 * 1024).toString('hex');
        fs.writeFileSync(path.join(old, 'index.html'), `Old site\n${html}`);
        git(old, 'add', '.');
        git(old, 'commit', '-qm', 'Old site\n\nDoratiger-Target: test');
        const parent = git(old, 'rev-parse', 'HEAD');
        const blob = git(old, 'rev-parse', 'HEAD:removed.bin');
        const oldHtml = git(old, 'rev-parse', 'HEAD:index.html');
        git(root, 'init', '--bare', '-q', repo);
        git(repo, 'config', 'uploadpack.allowFilter', 'true');
        git(old, 'push', repo, 'HEAD:refs/heads/pages');
        const nextHtml = `New site\n${html}`;
        fs.writeFileSync(path.join(artifact, 'index.html'), nextHtml);
        const target = { name: 'test', publish: { repo: pathToFileURL(repo).href, branch: 'pages' }, identity: {
            GIT_AUTHOR_NAME: 'Test', GIT_AUTHOR_EMAIL: 'test@example.test',
            GIT_COMMITTER_NAME: 'Test', GIT_COMMITTER_EMAIL: 'test@example.test',
        } };
        const record = { artifact, treeHash: digest(JSON.stringify(tree(artifact))) };
        const result = await publish(target, record, work);
        assert.equal(result.status, 'published');
        assert.equal(git(repo, 'rev-parse', 'pages^'), parent);
        assert.equal(git(repo, 'ls-tree', '--name-only', 'pages'), 'index.html');
        assert.equal(git(repo, 'show', 'pages:index.html'), nextHtml);
        const attempts = path.join(work, 'git', 'test');
        const checkout = path.join(attempts, fs.readdirSync(attempts)[0]);
        assert.ok(git(checkout, 'rev-list', '--objects', '--missing=print', 'HEAD').split('\n').includes(`?${blob}`), 'removed blob must not be downloaded, including during commit and push');
        assert.ok(git(checkout, 'rev-list', '--objects', '--missing=print', 'HEAD').split('\n').includes(`?${oldHtml}`), 'push must not fetch an old version as a delta base');
        await assert.rejects(require('../scripts/utils/multi-deploy/process').git(['show', `${parent}:removed.bin`], checkout), /MULTI_GIT/, 'unexpected access to an old blob must fail rather than fetch it');
        assert.ok(git(checkout, 'rev-list', '--objects', '--missing=print', 'HEAD').split('\n').includes(`?${blob}`));
        assert.equal((await publish(target, record, work)).status, 'unchanged');
        console.log('PASS: filtered publication preserves history and deletions without fetching old blobs.');
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
})().catch(error => { console.error(error); process.exitCode = 1; });
