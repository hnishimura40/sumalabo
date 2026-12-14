// Run explicitly against the proposed integration before enabling the Windows tasks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = file => readFileSync(new URL(file,import.meta.url),'utf8');
test('night article model is explicit, including the isolated research step',()=>{
  const config=JSON.parse(read('../../config/night-environment.json'));
  assert.equal(config.codex.model,'gpt-6.3-astra');
  assert.equal(config.codex.reasoningEffort,'high');
  for(const file of ['night-run.ps1','codex-refinement-step.mjs','codex-auth-probe.mjs']) {
    const source=read(file);
    assert.match(source,/codex\.model/);
    assert.doesNotMatch(source,/gpt-6\.2-sol/);
    assert.match(source,/night-cli\.mjs/);
  }
});
test('no global paste, foreground request or maximization in automated X flows',()=>{
  for(const f of ['night-x-profile-check.ps1','night-x-post-step.ps1','recover-x-pending.ps1']) {
    assert.doesNotMatch(read(f),/start-maximized|--new-window|SendKeys|SetForegroundWindow|ClipboardOnly|Set-Clipboard|x-post-chrome\.ps1/i);
  }
  assert.match(read('night-x-profile-check.ps1'),/-WindowStyle Hidden/);
  assert.match(read('night-x-post-step.ps1'),/Preserve-XPending/);
  assert.match(read('../../docs/x-post-codex-night-prompt.md'),/x_direct_upload_unavailable/);
});
