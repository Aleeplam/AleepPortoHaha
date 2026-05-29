import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const logPath = String.raw`C:\Users\Aleep\.gemini\antigravity-ide\brain\e48f4192-473f-49e1-b29c-761ffc6d0206\.system_generated\logs\transcript.jsonl`;

// Map of line number -> desired output file path (only the ones we need to restore)
const targetLines = new Map([
  [95, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\routes\layout.css`],
  [97, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\data\profile.ts`],
  [103, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\data\certificates.ts`],
  [105, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\data\achievements.ts`],
  [107, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\components\Button.svelte`],
  [109, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\components\Card.svelte`],
  [111, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\components\Terminal.svelte`],
  [115, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\components\MatrixCanvas.svelte`],
  [125, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\sections\About.svelte`],
  [127, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\sections\Skills.svelte`],
  [131, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\sections\Certificates.svelte`],
  [133, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\sections\Achievements.svelte`],
  [135, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\sections\Contact.svelte`],
  [137, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\lib\sections\Footer.svelte`],
]);

// Also check line 141 for +layout.svelte
targetLines.set(141, String.raw`c:\Users\Aleep\Desktop\AleepPortohaha\src\routes\+layout.svelte`);

const content = readFileSync(logPath, 'utf-8');
const lines = content.split('\n');

let restored = 0;
let failed = 0;

for (const [lineNum, outPath] of targetLines) {
  const lineIdx = lineNum - 1;
  if (lineIdx >= lines.length || !lines[lineIdx].trim()) {
    console.error(`LINE ${lineNum}: empty or out of range`);
    failed++;
    continue;
  }
  
  try {
    const data = JSON.parse(lines[lineIdx]);
    if (data.tool_calls) {
      for (const tc of data.tool_calls) {
        const args = tc.args || {};
        let code = args.CodeContent || '';
        
        // Unescape double-quoted JSON strings
        if (code.startsWith('"') && code.endsWith('"')) {
          code = JSON.parse(code);
        }
        
        if (code.length > 0) {
          mkdirSync(dirname(outPath), { recursive: true });
          writeFileSync(outPath, code, 'utf-8');
          console.log(`RESTORED [${code.length} bytes]: ${outPath}`);
          restored++;
        } else {
          console.error(`LINE ${lineNum}: empty CodeContent for ${outPath}`);
          failed++;
        }
      }
    }
  } catch (e) {
    console.error(`LINE ${lineNum}: Error - ${e.message}`);
    failed++;
  }
}

console.log(`\nDone: ${restored} restored, ${failed} failed`);

// Also search for +layout.svelte creation
console.log('\n--- Searching for +layout.svelte write ---');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('write_to_file') && line.includes('layout.svelte') && line.includes('+layout')) {
    console.log(`Found +layout.svelte write at line ${i + 1}`);
  }
}
