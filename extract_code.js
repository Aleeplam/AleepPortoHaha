import { readFileSync } from 'fs';

const logPath = String.raw`C:\Users\Aleep\.gemini\antigravity-ide\brain\e48f4192-473f-49e1-b29c-761ffc6d0206\.system_generated\logs\transcript.jsonl`;

const targetLines = new Map([
  [95, "layout.css"],
  [97, "profile.ts"],
  [103, "certificates.ts"],
  [105, "achievements.ts"],
  [123, "MatrixCanvas.svelte"],
  [125, "About.svelte"],
  [127, "Skills.svelte"],
  [129, "Card.svelte"],
  [131, "Certificates.svelte"],
  [133, "Achievements.svelte"],
  [135, "Contact.svelte"],
  [137, "Footer.svelte"],
  [139, "About.svelte_v2"],
  [146, "Button.svelte"],
  [186, "Button.svelte_v2"],
]);

const content = readFileSync(logPath, 'utf-8');
const lines = content.split('\n');

for (const [lineNum, label] of targetLines) {
  const lineIdx = lineNum - 1;
  if (lineIdx >= lines.length || !lines[lineIdx].trim()) continue;
  
  try {
    const data = JSON.parse(lines[lineIdx]);
    if (data.tool_calls) {
      for (const tc of data.tool_calls) {
        const args = tc.args || {};
        let code = args.CodeContent || '';
        let target = args.TargetFile || '';
        
        if (code.startsWith('"') && code.endsWith('"')) {
          code = JSON.parse(code);
        }
        if (target.startsWith('"') && target.endsWith('"')) {
          target = JSON.parse(target);
        }
        
        console.log(`\n${'='.repeat(80)}`);
        console.log(`LINE ${lineNum}: ${label}`);
        console.log(`TARGET FILE: ${target}`);
        console.log(`${'='.repeat(80)}`);
        console.log(code);
      }
    }
  } catch (e) {
    console.error(`LINE ${lineNum}: Error - ${e.message}`);
  }
}
