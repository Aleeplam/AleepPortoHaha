$logPath = "C:\Users\Aleep\.gemini\antigravity-ide\brain\e48f4192-473f-49e1-b29c-761ffc6d0206\.system_generated\logs\transcript.jsonl"
$lines = Get-Content $logPath
$lineNum = 0
foreach ($line in $lines) {
    $lineNum++
    if ($line -match "write_to_file" -and $line -match "CodeContent") {
        # Find file targets
        if ($line -match "Button\.svelte|Card\.svelte|MatrixCanvas\.svelte|Terminal\.svelte|About\.svelte|Achievements\.svelte|Certificates\.svelte|Contact\.svelte|Footer\.svelte|Skills\.svelte|layout\.svelte|layout\.css|profile\.ts|certificates\.ts|achievements\.ts") {
            Write-Output "LINE $lineNum MATCH: $($Matches[0])"
        }
    }
}
