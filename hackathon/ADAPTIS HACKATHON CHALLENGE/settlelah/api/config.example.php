<?php
// Copy this file to config.php and put your Anthropic API key below.
// Get a key at https://console.anthropic.com/ (API usage is billed to that account).
// Never share config.php or commit it to GitHub.

return [
    'api_key'       => 'sk-ant-PASTE-YOUR-KEY-HERE',

    // Optional: models per task. "quick" runs the voice assistant, "default" reads receipt photos.
    'model_quick'   => 'claude-haiku-5-5',
    'model_default' => 'claude-sonnet-5-5',
    'model_complex' => 'claude-sonnet-5-5',
];
