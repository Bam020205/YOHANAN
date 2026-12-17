import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// The public release marker identifies the last private content tree we shipped.
// Missing input alone is not evidence that the editor removed a live record.
export function publicationGuard(source) {
  const git = (...args) => execFileSync('git', ['-C', source, ...args], { encoding: 'utf8' });
  const { revision } = JSON.parse(readFileSync('content/release.json', 'utf8'));
  if (!/^[0-9a-f]{40}$/.test(revision)) throw Error('Invalid CMS release revision');
  if (process.env.GITHUB_ACTIONS === 'true') {
    // Never let a delayed retry replace a newer release with an older snapshot.
    git('merge-base', '--is-ancestor', revision, 'HEAD');
  }
  let removed;
  function deletions() {
    removed ??= new Set(git('diff', '--no-renames', '--name-only', '-z',
      '--diff-filter=D', revision, 'HEAD', '--').split('\0'));
    return removed;
  }
  return {
    requireDeletion(file) {
      if (!deletions().has(file)) {
        throw Error('Publishing stopped: missing ' + file + ' without a corresponding CMS deletion. Reconcile the two repositories first.');
      }
    },
    checkCertificates(previousCount, files) {
      // Public certificates do not carry their private source filenames.
      if (files.length >= previousCount) return;
      const deleted = [...deletions()].filter(file => /^certificates\/[^/]+\.json$/.test(file));
      if (files.length + deleted.length < previousCount) {
        throw Error('Publishing stopped: certificate count fell without matching CMS deletions.');
      }
    },
    checkIdentity(live, incoming) {
      const keys = ['logo', 'share', 'shareAlt'].filter(key => live?.[key] !== incoming[key]);
      if (!keys.length) return;
      const prior = JSON.parse(git('show', revision + ':settings/identity.json'));
      for (const key of keys) {
        if (prior[key] !== live?.[key]) {
          throw Error('Publishing stopped: conflicting site identity field ' + key + '. Sync the current live value into Sveltia first.');
        }
      }
    }
  };
}
