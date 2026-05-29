import json
import sys

log_path = r"C:\Users\Aleep\.gemini\antigravity-ide\brain\e48f4192-473f-49e1-b29c-761ffc6d0206\.system_generated\logs\transcript.jsonl"

target_lines = {
    95: "layout.css",
    97: "profile.ts", 
    103: "certificates.ts",
    105: "achievements.ts",
    123: "MatrixCanvas.svelte",
    125: "About.svelte",
    127: "Skills.svelte",
    131: "Certificates.svelte",
    133: "Achievements.svelte",
    135: "Contact.svelte",
    137: "Footer.svelte",
    139: "About.svelte (2nd version)",
    146: "Button.svelte (final)",
    186: "Button.svelte (another)",
}

with open(log_path, 'r', encoding='utf-8') as f:
    for i, line in enumerate(f, 1):
        if i in target_lines:
            try:
                data = json.loads(line)
                if 'tool_calls' in data:
                    for tc in data['tool_calls']:
                        args = tc.get('args', {})
                        code = args.get('CodeContent', '')
                        target = args.get('TargetFile', '')
                        # Clean the code content - it's double-escaped
                        if code.startswith('"') and code.endswith('"'):
                            code = json.loads(code)
                        if target.startswith('"') and target.endswith('"'):
                            target = json.loads(target)
                        print(f"\n{'='*80}")
                        print(f"LINE {i}: {target_lines[i]}")
                        print(f"TARGET FILE: {target}")
                        print(f"{'='*80}")
                        print(code)
            except Exception as e:
                print(f"LINE {i}: Error parsing - {e}", file=sys.stderr)
