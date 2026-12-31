// Local preflight for the journal. Does not access network services or print file contents.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, realpathSync} from 'node:fs';
import {dirname, isAbsolute, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const paths = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
  {cwd:root, encoding:'utf8'}).split('\0').filter(Boolean);
const files = new Set(paths);
// Only the reviewed, redacted contest evidence pack may be an archive.
// Pin both artifacts: a renamed archive or changed pack fails preflight.
const reviewedPacks = new Map([
  ['evidence/08/Ghost_Companion_Codex_Evidence_Pack.pdf',
    '0d0745692267e866025e7e24930c07caa216f9e9166074592e096c6a9b9fef8c'],
  ['evidence/08/Ghost_Companion_Codex_Evidence_Pack.zip',
    '72fb76989f11972963669b811472b2dbeaa95640b3d47e864e8d99f39f729360'],
]);
let errors = 0, links = 0;
function issue(path, reason) {
  console.error(path, reason);
  errors++;
}
function outside(path) {
  const rel = relative(root, path);
  return isAbsolute(rel) || rel === '..' || rel.startsWith('..'+sep);
}
for (const path of files) {
  const file = resolve(root, path);
  if (!existsSync(file) || outside(realpathSync(file))) {
    issue(path, 'missing file or external target');
    continue;
  }
  const approved = reviewedPacks.get(path);
  if (approved) {
    if (createHash('sha256').update(readFileSync(file)).digest('hex') !== approved)
      issue(path, 'reviewed evidence pack checksum changed; inspect and re-approve');
    continue;
  }
  if (/(^|\/)(\.env(?:\..*)?|pairing\..*|device_secrets\.json|credentials.*\.json)$|\.(bin|zip|bundle|key|pem|pfx|log|wav|elf|map)$/i.test(path)) {
    issue(path, 'private artifact requires removal from the public change');
    continue;
  }
  if (!/\.(md|js|mjs|html|json|txt|yml|yaml)$/i.test(path)) continue;
  const text = readFileSync(file, 'utf8');
  if (/-----BEGIN (?:\w+ )?PRIVATE KEY-----|(?:sk-|ghp_|github_pat_)[\w-]{30,}|gc_[a-f0-9]{64}/i.test(text))
    issue(path, 'possible credential, inspect privately');
  if (!path.endsWith('.md')) continue;
  for (const [, url] of text.matchAll(/\]\(([^()\s]+)\)/g)) {
    if (/^(?:https?:|mailto:|#)/i.test(url)) continue;
    links++;
    const target = resolve(dirname(file), decodeURIComponent(url.split(/[?#]/)[0]));
    const key = relative(root, target).split(sep).join('/');
    if (outside(target) || !(files.has(key) || paths.some(name => name.startsWith(key + '/'))))
      issue(path, 'link target missing from journal or outside repository');
  }
}
console.log(JSON.stringify({files: files.size, links, errors}));
process.exitCode = errors ? 1 : 0;
